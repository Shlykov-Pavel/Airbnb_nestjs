import { Module } from "@nestjs/common";
import { SheduleController } from "./shedule.controller";


@Module({
    controllers: [SheduleController]
})
export class SheduleModule {}