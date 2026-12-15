export const Permissions = Object.freeze({
    ADMIN: { value: 1, text: "מנהל" },
    USER: { value: 2, text: "משתמש" },
});

export function getPermissionByValue(value) {
    return Object.values(Permissions).find(p => p.value === Number(value));
}

export const isAdmin = (user) => Number(user?.permission) === Permissions.ADMIN.value;
