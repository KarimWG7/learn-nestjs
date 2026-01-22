import { SetMetadata } from '@nestjs/common';

const AllowAnonymous = () => {
  return SetMetadata('isPublic', true);
};
export default AllowAnonymous;
