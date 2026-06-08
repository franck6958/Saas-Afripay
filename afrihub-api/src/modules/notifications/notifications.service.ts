import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from './notification.entity';
import { NotificationChannel, NotificationStatus } from '../../common/enums';

/**
 * Abstraction d'envoi (EF-040/041). Au MVP, l'envoi réel est simulé (log +
 * persistance). Les adaptateurs AfricasTalking (SMS) et WhatsApp Business API
 * se branchent ici derrière la même interface.
 */
@Injectable()
export class NotificationsService {
  private readonly logger = new Logger('Notifications');

  constructor(
    @InjectRepository(Notification)
    private readonly repo: Repository<Notification>,
  ) {}

  async send(params: {
    userId?: string;
    channel: NotificationChannel;
    to: string;
    template: string;
    body: string;
  }): Promise<Notification> {
    const notif = this.repo.create({
      ...params,
      status: NotificationStatus.QUEUED,
    });
    await this.repo.save(notif);

    // ── Simulation d'envoi (remplacer par le provider réel) ──
    try {
      this.logger.log(
        `[${params.channel.toUpperCase()}→${params.to}] ${params.body}`,
      );
      notif.status = NotificationStatus.SENT;
      notif.sentAt = new Date();
    } catch (e) {
      notif.status = NotificationStatus.FAILED;
      notif.error = (e as Error).message;
    }
    return this.repo.save(notif);
  }

  sms(to: string, template: string, body: string, userId?: string) {
    return this.send({ channel: NotificationChannel.SMS, to, template, body, userId });
  }

  whatsapp(to: string, template: string, body: string, userId?: string) {
    return this.send({
      channel: NotificationChannel.WHATSAPP,
      to,
      template,
      body,
      userId,
    });
  }

  recent(limit = 50) {
    return this.repo.find({ order: { createdAt: 'DESC' }, take: limit });
  }
}
