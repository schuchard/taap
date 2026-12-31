# Security policy

The latest published 1.x release receives security fixes. Use a supported Node.js
version from the [compatibility matrix](README.md#compatibility-and-support).

Send reports privately to [the maintainer](mailto:schuchard.kevin@gmail.com).
Include the taap version, environment, steps to reproduce and expected impact.
Remove secrets and personal data. Keep details out of public issues until a fix is available.

The guards read JavaScript tags. They cannot verify a schema, guarantee that a
value is a primitive or prevent an object from supplying a false tag. An object
can also run code when a getter reads its tag. Validate data at the trust boundary.
