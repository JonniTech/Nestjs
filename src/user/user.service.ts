import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
    private users = [
        {id: 1, name: "John Doe", role: "admin"},
        {id: 2, name: "Jane Smith", role: "user"},
        {id: 3, name: "Bob Johnson", role: "user"},
        {id: 4, name: "Alice Williams", role: "admin"}, 
        {id: 5, name: "Charlie Brown", role: "user"},
        {id: 6, name: "Eve Davis", role: "user"},
        {id: 7, name: "Frank Miller", role: "admin"},
        {id: 8, name: "Grace Lee", role: "user"},
        {id: 9, name: "Hank Wilson", role: "user"},
        {id: 10, name: "Ivy Taylor", role: "admin"}
    ];

    findAll(role?: string){
        return this.users.filter(user => !role || user.role === role);
    }

    findOne(id: number){
        return this.users.find(user => user.id === id);
    }

    createOne(user: CreateUserDto){
        const newUser = {id: this.users.length + 1, ...user, role: "user"};
        this.users.push(newUser);
        return newUser;
    }

    updateOne(id: number, user: UpdateUserDto){
        const existingUser = this.users.find(u => u.id === id);
        if(existingUser){
            const keys = Object.keys(user) as (keyof UpdateUserDto)[];
            for(const key of keys){
                const val = user[key];
                if(val !== undefined){
                    (existingUser as any)[key] = val;
                }
            }
            return existingUser;
        }
        return null;
    }

    deleteOne(id: number){
        const index = this.users.findIndex(u => u.id === id);
        if(index !== -1){
            const deletedUser = this.users.splice(index, 1);
            return deletedUser[0];
        }
        return null;
    }
}
