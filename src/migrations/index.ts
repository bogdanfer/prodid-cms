import * as migration_20261230_000743 from './20261230_000743';
import * as migration_20261230_003321 from './20261230_003321';

export const migrations = [
  {
    up: migration_20261230_000743.up,
    down: migration_20261230_000743.down,
    name: '20261230_000743',
  },
  {
    up: migration_20261230_003321.up,
    down: migration_20261230_003321.down,
    name: '20261230_003321'
  },
];
