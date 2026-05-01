import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DeviceService {
  private readonly isWebViewFlag: boolean;

  

  constructor() {
    const ua = navigator.userAgent || '';
    const hasUAFlag = /ElderHealthApp\/1\.0/i.test(ua);
    const hasParam = new URLSearchParams(window.location.hash.split('?')[1] || '').get('client') === 'android';
    const hasBridge = typeof (window as any).AndroidBridge !== 'undefined'; // ha JS bridge-et adnál
    const local = localStorage.getItem('CLIENT') === 'android'; // ha később így állítod

    this.isWebViewFlag = !!(hasUAFlag || hasParam || hasBridge || local);
  }

  isWebView(): boolean {
    return this.isWebViewFlag;
  }

  isDesktop(): boolean {
    return !this.isWebViewFlag;
  }

}