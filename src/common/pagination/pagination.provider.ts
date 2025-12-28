import { Inject, Injectable } from '@nestjs/common';
import PaginationQueryDto from './dto/pagination-query.dto';
import {
  FindManyOptions,
  FindOptionsWhere,
  ObjectLiteral,
  Repository,
} from 'typeorm';
import Paginated from './paginator.interface';
import { Request } from 'express';
import { REQUEST } from '@nestjs/core';

@Injectable()
export class PaginationProvider {
  constructor(@Inject(REQUEST) private readonly req: Request) {}

  private getLinks<T>(
    totalPages: number,
    currentPage: number,
  ): Paginated<T>['links'] {
    let previous: string, next: string;

    const baseUrl = this.req.protocol + '://' + this.req.headers.host + '/';
    const newUrl = new URL(this.req.url, baseUrl);

    const currentPageLink = newUrl.toString();

    if (currentPage < totalPages) {
      newUrl.searchParams.set('page', (currentPage + 1).toString());
      next = newUrl.toString();
    }

    if (currentPage > 1) {
      newUrl.searchParams.set('page', (currentPage - 1).toString());
      previous = newUrl.toString();
    }

    newUrl.searchParams.set('page', '1');
    const firstPage = newUrl.toString();

    newUrl.searchParams.set('page', totalPages.toString());
    const lastPage = newUrl.toString();

    return {
      currentPage: currentPageLink,
      firstPage,
      lastPage,
      previous,
      next,
    };
  }

  public async paginateQuery<T extends ObjectLiteral>(
    { limit, page }: PaginationQueryDto,
    repositroy: Repository<T>,
    where?: FindOptionsWhere<T>,
    options?: FindManyOptions<T>,
  ): Promise<Paginated<T>> {
    const result = await repositroy.find(
      Object.assign(
        {
          where,
          skip: limit * (page - 1),
          take: limit,
        },
        options,
      ),
    );

    const totalItmes = await repositroy.count();
    const totalPages = Math.ceil(totalItmes / limit);
    const links = this.getLinks(totalPages, page);

    const response = {
      data: result,
      meta: {
        currentPage: page,
        itemsPerPage: limit,
        totalItems: totalItmes,
        totalPages,
      },
      links,
    };

    return response;
  }
}
