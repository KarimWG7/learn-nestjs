import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import ActiveUserType from '../interfaces/active-user.interface';

const ActiveUser = createParamDecorator(
  (field: keyof ActiveUserType | undefined, context: ExecutionContext) => {
    const user: ActiveUserType = context.switchToHttp().getRequest().user;
    return field ? user?.[field] : user;
  },
);

export default ActiveUser;
