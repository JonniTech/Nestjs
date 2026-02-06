import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,ValidationPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('user')
export class UserController {

    constructor(private userService: UserService) { } // this will automatically inject the UserService instance into the controller

    @Get()
    findAll(@Query("role") role?: string) {
        return this.userService.findAll(role);
    }

    @Get("/:id")
    findOne(@Param("id", ParseIntPipe) id: number) {
        return this.userService.findOne(id);
    }

    @Post()
    createOne(@Body(ValidationPipe) createUserDto: CreateUserDto) {
        return this.userService.createOne(createUserDto);
    }

    @Patch("/:id")
    updateOne(@Param("id",ParseIntPipe) id: number, @Body(ValidationPipe) updateUserDto: UpdateUserDto) {
        return this.userService.updateOne(id, updateUserDto);
    }

    @Delete("/:id")
    deleteOne(@Param("id", ParseIntPipe) id: number) {
        return this.userService.deleteOne(id);
    }

}
