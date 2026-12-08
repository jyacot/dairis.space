import { Component } from '@angular/core';

const WHATSAPP_NUMBER = '584122747566';

@Component({
    selector: 'app-main-card',
    templateUrl: './main-card.component.html',
    styleUrls: ['./main-card.component.scss'],
    standalone: false
})
export class MainCardComponent {
  readonly email = 'hola@dairis.space';
  readonly whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;

  /** Enlace de WhatsApp con un mensaje ya escrito (traducido). */
  whatsapp(message: string): string {
    return `${this.whatsappUrl}?text=${encodeURIComponent(message)}`;
  }
}
