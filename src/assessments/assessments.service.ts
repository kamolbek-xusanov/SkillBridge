import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAssessmentDto } from './dto/create-assessment.dto';

@Injectable()
export class AssessmentsService {

    constructor(private prisma: PrismaService) { }

    getAll() {
        return this.prisma.assessment.findMany()
    }

    async getById(id: number) {
        const assessment = await this.prisma.assessment.findUnique({ where: { id } })
        if (!assessment) {
            throw new NotFoundException("Not found")
        }
        return assessment
    }

    createAssessment(dto: CreateAssessmentDto) {
        return this.prisma.assessment.create({
            data: {
                title: dto.title,
                type: dto.type,
            },
        });
    }
}
