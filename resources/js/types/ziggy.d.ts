declare module 'ziggy-js' {
  import { Config, Router } from 'ziggy-js';
  const route: (name?: string, params?: any, absolute?: boolean, config?: Config) => string | Router;
  export default route;
}