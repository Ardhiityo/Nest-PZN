import {
    Controller,
    Get,
    Header,
    HttpCode,
    Inject,
    Optional,
    Param,
    Post,
    Query,
    Redirect,
    Req,
    Res,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { UserService } from '../../user/user.service';
import { Connection } from '../../connection/connection';
import { MailService } from '../../mail/mail.service';
import { UserRepository } from '../../user-repository/user-repository';
import { MemberService } from '../../member/member.service';

@Controller('/api/users')
export class UserController {

    // property injection
    // @Inject() // jika tanpa optional wajib inject user service
    // @Optional() // // jika optional tidak wajib inject user service
    // private userService: UserService;

    // direkomendasikan menggunakan constructor untuk inject 
    constructor(
        private userService: UserService,
        private connection: Connection,
        private mailService: MailService,
        private userRepository: UserRepository,
        @Inject('EmailService') private emailService: MailService,
        private memberService: MemberService
    ) { }

    @Get('/connection')
    getConnection() {
        this.emailService.send();
        this.userRepository.createUser();
        this.mailService.send();
        console.log(this.connection.getName());
    }

    @Get('/module-ref')
    getModuleRef() {
        this.memberService.sendMail();
        const connection = this.memberService.getConnectionName();
        console.log(connection);
    }

    @Get('/say')
    async getName(@Query('name') name: string) {
        return this.userService.sayHello(name);
    }

    @Get('/template')
    template(@Query('name') name: string, @Res() response: Response) {
        return response.render('index.html', {
            title: 'Template Engine',
            name,
        });
    }

    @Get('/set-cookie')
    setCookie(@Query('name') name: string, @Res() response: Response) {
        response.cookie('name', name);
        return response.status(200).send('OK');
    }

    @Get('/get-cookie')
    getCookie(@Req() request: Request) {
        return request.cookies['name'];
    }

    @Post() //akan mengarah ke api/users
    post() {
        return 'POST';
    }

    @Get('/sample')
    get() {
        //nama method bebas tidak harus post, atau get
        return 'GET';
    }

    @Get('/sample-response')
    @HttpCode(200)
    @Header('Content-Type', 'application/json')
    sampleResponse(): Record<string, string> {
        return {
            data: 'Sample JSONs',
        };
    }

    @Get('/sample-redirect')
    @Redirect('/api/users/sample')
    sampleRedirect() {
        //
    }

    @Get('/hello')
    getHello(
        @Query('first_name') first_name: string,
        @Query('last_name') last_name: string,
    ) {
        return `Hello ${first_name} ${last_name}`;
    }

    @Get(':id')
    getId(@Param('id') id: string) {
        return `Id : ${id}`;
    }
}
