//src/_helpers/role.ts

//Why an enum?  Instead of magic strings like `'Admin'`, 
//we use `Role.Admin`. TypeScript will catch typos at compile time!
export enum Role{
    Admin = 'Admin',
    User = 'User'
}