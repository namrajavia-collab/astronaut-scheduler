import logger from '../../common/logger';

export interface Observer {
  notify(message: string): void;
}

export class ConflictObserver implements Observer {
  notify(message: string): void {
    // Real app could send email/push; here we log & print
    logger.warn('[CONFLICT] ' + message);
    console.warn('[CONFLICT NOTICE] ' + message);
  }
}
