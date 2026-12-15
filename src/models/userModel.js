import { Permissions } from '../constants/permissions';

export const createEmptyUser = () => ({
    id: '',
    name: '',
    phone: '',
    email: '',
    password: '',
    permission: Permissions.USER.value
});
