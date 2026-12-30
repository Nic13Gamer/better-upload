# @better-upload/client

## 3.0.23

## 3.0.22

## 3.0.21

## 3.0.20

## 3.0.19

### Patch Changes

- [`0609b09`](https://github.com/Nic13Gamer/better-upload/commit/0609b09b7079a455ff18a82835c1e8ab95e04c6f) Thanks [@Nic13Gamer](https://github.com/Nic13Gamer)! - Treat all `2xx` status codes returned from S3 as successful

## 3.0.18

### Patch Changes

- [`61aecaf`](https://github.com/Nic13Gamer/better-upload/commit/61aecaf08bf4438fed8204c7316ceeffea0e0ccb) Thanks [@Nic13Gamer](https://github.com/Nic13Gamer)! - Change package exports to `default`

## 3.0.17

## 3.0.16

### Patch Changes

- [`63e34aa`](https://github.com/Nic13Gamer/better-upload/commit/63e34aa4111602c0b6dfa7e7f03064b732349f42) Thanks [@Nic13Gamer](https://github.com/Nic13Gamer)! - Fix exports

## 3.0.15

## 3.0.14

## 3.0.13

## 3.0.12

## 3.0.11

## 3.0.10

## 3.0.9

## 3.0.8

## 3.0.7

### Patch Changes

- [`4f1bb6f`](https://github.com/Nic13Gamer/better-upload/commit/4f1bb6fbfbf6a86a686e8d0b156c65282264a677) Thanks [@Nic13Gamer](https://github.com/Nic13Gamer)! - Skip upload for specific files

## 3.0.6

## 3.0.5

### Patch Changes

- [`fbcf0e3`](https://github.com/Nic13Gamer/better-upload/commit/fbcf0e31d6b3cb687746ad6fde950807910a0cf9) Thanks [@Nic13Gamer](https://github.com/Nic13Gamer)! - Use headers instead of query params for PUT

## 3.0.4

## 3.0.3

## 3.0.2

## 3.0.1

## 3.0.0

### Major Changes

- [#72](https://github.com/Nic13Gamer/better-upload/pull/72) [`f83e990`](https://github.com/Nic13Gamer/better-upload/commit/f83e9905205de1e202f15fc3afc9883bcfad2360) Thanks [@Nic13Gamer](https://github.com/Nic13Gamer)! - Version 3.0.0

  ## Breaking Changes

  ### New package

  The `better-upload` package has been split into separate packages. Everything exported from `better-upload/client` is now available at `@better-upload/client`.

  ```bash
  npm remove better-upload
  npm install @better-upload/client
  ```

  ### Object info

  `objectKey` has been removed from `FileUploadInfo` and replaced with `objectInfo`, which contains more information about the S3 object, such as `key`, `metadata`, and `cacheControl`.

  `objectInfo` is now present on all instances where you would previously find `objectKey`. Here's an example of how to update your code:

  Before:

  ```tsx
  useUploadFile({
    route: 'demo',
    onUploadComplete: ({ file }) => {
      console.log(file.objectKey);
      // object metadata and cacheControl are missing
    },
  });
  ```

  After:

  ```tsx
  useUploadFile({
    route: 'demo',
    onUploadComplete: ({ file }) => {
      console.log(file.objectInfo.key);
      // there is also .metadata and .cacheControl
    },
  });
  ```
