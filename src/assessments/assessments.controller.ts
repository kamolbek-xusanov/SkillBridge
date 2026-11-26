import { Body, Controller, Get, NotFoundException, Param, Post } from '@nestjs/common';
import { CreateAssessmentDto } from './dto/create-assessment.dto';
import { AssessmentsService } from './assessments.service';


@Controller('assessments')
export class AssessmentsController {

    constructor(private assessmentService: AssessmentsService) { }

    @Get()
    getAll() {
        return this.assessmentService.getAll()
    }


    @Get(':id')
    async getAssessment(@Param('id') id: string) {
        const assessmentId = Number(id)
        const result = await this.assessmentService.getById(assessmentId)

        return result
    }

    @Post()
    postAssessment(@Body() body: CreateAssessmentDto) {
        return this.assessmentService.createAssessment(body)
    }
}