import { Injectable } from '@nestjs/common';
import { Connection } from '../connection/connection';

@Injectable()
export class UserRepository {
    public connection: Connection;

    createUser() {
        console.log(`User created with connection ${this.connection.getName()}`);
    }
}

export function createUserRepository(connection: Connection): UserRepository {
    const userRepository = new UserRepository();
    userRepository.connection = connection;

    return userRepository;
}
