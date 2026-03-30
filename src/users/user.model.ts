//src/users/user.model.ts
import{DataTypes, Model, Optional} from 'sequelize';
import type {Sequelize} from 'sequelize';

//Define the attribute interface
export interface UserAttributes {
    id: number;
    email: string;
    passwordHash: string;
    title: string;
    firstName: string;
    lastName: string;
    role: string;
    createdAt: Date; //add this
    updatedAt: Date; // add this
}

//Define optional attributes for creation
export interface UserCreationAttributes 
    //→ Marks fields that aren't required on creation
    extends Optional<UserAttributes, 'id' | 'createdAt' | 'updatedAt'>{} 

//Define the Sequelize attributes for creation
export class User
    extends Model<UserAttributes, UserCreationAttributes>
    implements UserAttributes{

        public id!: number;
        public email!: string;
        public passwordHash!: string;
        public title!: string;
        public firstName!: string;
        public lastName!: string;
        public role!: string;
        public readonly createdAt!: Date; //add this
        public readonly updatedAt!: Date;
    }

//Export the model initializer function
//→ Returns the model class type, not an instance
export default function (sequelize: Sequelize): typeof User{
    User.init(
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            email: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true,
            },
            passwordHash:{
                type: DataTypes.STRING,
                allowNull: false,
            },
            title: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            firstName:{
                type: DataTypes.STRING,
                allowNull: false,
            },
            lastName:{
                type: DataTypes.STRING,
                allowNull: false,
            },
            role:{
                type: DataTypes.STRING,
                allowNull: false,
            },
            createdAt:{
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: DataTypes.NOW,
            },
            updatedAt:{
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: DataTypes.NOW,
            },
        },
        {
            sequelize,
            modelName:'User',
            tableName:'users',
            timestamps: true, //Ensure this is true(default)
            defaultScope:{
                attributes:{ exclude: ['passwordHash']},
            },
            scopes:{
                withHash:{
                    attributes:{ include: ['passwordHash' ] },
                },
        
            },
        }
    );
    return User;
}
