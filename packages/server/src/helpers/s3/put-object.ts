import type { Client } from '@/types/clients';
import type {
  ObjectAcl,
  ObjectMetadata,
  StorageClass,
  Tagging,
} from '@/types/s3';
import {
  encodeS3Key,
  encodeTagging,
  getBodyContentLength,
  throwS3Error,
} from '@/utils/s3';

/**
 * Put an object into an S3 bucket. Do not use for files larger than 5GB (use multipart uploads instead).
 *
 * Do not use this for client-side uploads, use the standard Better Upload router insted.
 */
export async function putObject(
  client: Client,
  params: {
    bucket: string;
    key: string;
    body: BodyInit;
    contentType: string;
    contentLength?: number;
    metadata?: ObjectMetadata;
    acl?: ObjectAcl;
    storageClass?: StorageClass;
    cacheControl?: string;
    tagging?: Tagging;
  }
) {
  const contentLength =
    params.contentLength ?? getBodyContentLength(params.body);

  await throwS3Error(
    client.s3.fetch(
      `${client.buildBucketUrl(encodeS3Key(params.bucket))}/${encodeS3Key(params.key)}`,
      {
        method: 'PUT',
        headers: {
          'content-type': params.contentType,
          ...(contentLength !== null
            ? { 'content-length': contentLength.toString() }
            : {}),
          ...(params.acl ? { 'x-amz-acl': params.acl } : {}),
          ...(params.storageClass
            ? { 'x-amz-storage-class': params.storageClass }
            : {}),
          ...(params.cacheControl
            ? { 'cache-control': params.cacheControl }
            : {}),
          ...Object.fromEntries(
            Object.entries(params.metadata || {}).map(([key, value]) => [
              `x-amz-meta-${key.toLowerCase()}`,
              value,
            ])
          ),
          ...(params.tagging
            ? { 'x-amz-tagging': encodeTagging(params.tagging) }
            : {}),
        },
        body: params.body,
        aws: { signQuery: true, allHeaders: true },
      }
    )
  );
}
