import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export class Connection {
    getName(): string | null {
        return null;
    }
}

@Injectable()
export class MySQLConnection extends Connection {
    getName() {
        return 'MySQL';
    }
}

@Injectable()
export class MongoDBConnection extends Connection {
    getName() {
        return 'MongoDB';
    }
}

export function createConnection(configService: ConfigService) {
    console.log(configService.get('DATABASE'));
    if (configService.get('DATABASE') == 'mysql') {
        return new MySQLConnection();
    } else {
        return new MongoDBConnection();
    }
}
