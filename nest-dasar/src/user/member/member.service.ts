import { Injectable } from '@nestjs/common';
import { Connection } from '../connection/connection';
import { ModuleRef } from '@nestjs/core';
import { MailService } from '../mail/mail.service';

@Injectable()
export class MemberService {
    constructor(private moduleRef: ModuleRef) { }

    getConnectionName(): string | null {
        const connection = this.moduleRef.get(Connection);
        return connection.getName();
    }

    sendMail(): void {
        const mail = this.moduleRef.get(MailService);
        mail.send();
    }
}
