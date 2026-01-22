import { Module } from "@nestjs/common";
import { SсheduleController } from "./sсhedule.controller";


@Module({
    controllers: [SсheduleController]
})
export class ScheduleModule {}