import path from 'node:path';
// The SDK is supplied separately and never committed to this repository.
export function resolveSdkDirectory(appRoot){return path.resolve(process.env.SCDDB_SDK_DIR||path.join(appRoot,'../../../starcitizen-sdk-sc-5.0.4'));}
