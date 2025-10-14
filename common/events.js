// Erro de exportação/importação ao usar module.exports
// ms_users |
// ms_users | > users-service@1.0.0 start
// ms_users | > node src/index.js
// ms_users |
// ms_users | file:///app/src/index.js:5
// ms_users | import { ROUTING_KEYS } from '../common/events.js';
// ms_users | ^^^^^^^^^^^^
// ms_users | SyntaxError: The requested module '../common/events.js' does not provide an export named 'ROUTING_KEYS'
// ms_users | at ModuleJob._instantiate (node:internal/modules/esm/module_job:213:21)
// ms_users | at async ModuleJob.run (node:internal/modules/esm/module_job:320:5)
// ms_users | at async ModuleLoader.import (node:internal/modules/esm/loader:606:24)
// ms_users | at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:117:5)
// ms_users |
// ms_users | Node.js v20.19.5
// alteração do module.exports para export const ROUTING_KEYS por conta de uma diferença de arquitetura de módulos

export const ROUTING_KEYS = {
  ROUTING_KEYS: {
    USER_CREATED: 'user.created',
    ORDER_CREATED: 'order.created'
  }
};
