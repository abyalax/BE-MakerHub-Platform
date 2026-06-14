import { UserPayload } from '~/common/types/global';

export class UserUtil {
  static hasRole(user: UserPayload, roleName: string): boolean {
    return user?.roles?.some((role) => role === roleName) ?? false;
  }
}
