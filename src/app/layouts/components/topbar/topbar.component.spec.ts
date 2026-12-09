import { DOCUMENT } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { TopbarComponent } from './topbar.component';

describe('TopbarComponent', () => {
  let component: TopbarComponent;
  let fixture: ComponentFixture<TopbarComponent>;
  let doc: Document;
  let fullscreenElement: Element | null;
  let fullscreenEnabled: boolean;
  let requestFullscreenSpy: ReturnType<typeof vi.fn>;
  let exitFullscreenSpy: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopbarComponent],
    }).compileComponents();

    doc = TestBed.inject(DOCUMENT);
    fullscreenElement = null;
    fullscreenEnabled = true;

    Object.defineProperty(doc, 'fullscreenElement', {
      configurable: true,
      get: () => fullscreenElement,
    });
    Object.defineProperty(doc, 'fullscreenEnabled', {
      configurable: true,
      get: () => fullscreenEnabled,
    });

    requestFullscreenSpy = vi.fn().mockImplementation(async () => {
      fullscreenElement = doc.documentElement;
      doc.dispatchEvent(new Event('fullscreenchange'));
    });
    exitFullscreenSpy = vi.fn().mockImplementation(async () => {
      fullscreenElement = null;
      doc.dispatchEvent(new Event('fullscreenchange'));
    });

    Object.defineProperty(doc.documentElement, 'requestFullscreen', {
      configurable: true,
      value: requestFullscreenSpy,
    });
    Object.defineProperty(doc, 'exitFullscreen', {
      configurable: true,
      value: exitFullscreenSpy,
    });

    fixture = TestBed.createComponent(TopbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  function getFullscreenButton(): HTMLButtonElement {
    const button = fixture.nativeElement.querySelector(
      'button[aria-pressed]',
    ) as HTMLButtonElement | null;
    if (!button) {
      throw new Error('Fullscreen button not found');
    }
    return button;
  }

  function getFullscreenIcon(): HTMLElement {
    const icon = getFullscreenButton().querySelector('i');
    if (!icon) {
      throw new Error('Fullscreen icon not found');
    }
    return icon;
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should enter and exit fullscreen when clicking the button', async () => {
    const button = getFullscreenButton();
    const icon = getFullscreenIcon();

    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(icon.classList.contains('mgc_fullscreen_line')).toBe(true);
    expect(icon.classList.contains('mgc_fullscreen_exit_line')).toBe(false);

    button.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(requestFullscreenSpy).toHaveBeenCalledTimes(1);
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(icon.classList.contains('mgc_fullscreen_line')).toBe(false);
    expect(icon.classList.contains('mgc_fullscreen_exit_line')).toBe(true);

    button.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(exitFullscreenSpy).toHaveBeenCalledTimes(1);
    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(icon.classList.contains('mgc_fullscreen_line')).toBe(true);
    expect(icon.classList.contains('mgc_fullscreen_exit_line')).toBe(false);
  });

  it('should intercept F11 keydown and toggle fullscreen', async () => {
    const event = new KeyboardEvent('keydown', {
      bubbles: true,
      cancelable: true,
      key: 'F11',
    });

    doc.dispatchEvent(event);
    await fixture.whenStable();
    fixture.detectChanges();

    expect(event.defaultPrevented).toBe(true);
    expect(requestFullscreenSpy).toHaveBeenCalledTimes(1);
    expect(getFullscreenButton().getAttribute('aria-pressed')).toBe('true');
  });

  it('should ignore repeated F11 keydown events while preventing default', async () => {
    const event = new KeyboardEvent('keydown', {
      bubbles: true,
      cancelable: true,
      key: 'F11',
      repeat: true,
    });

    doc.dispatchEvent(event);
    await fixture.whenStable();

    expect(event.defaultPrevented).toBe(true);
    expect(requestFullscreenSpy).not.toHaveBeenCalled();
  });

  it('should not toggle or prevent F11 when fullscreen is disabled', async () => {
    fullscreenEnabled = false;

    const event = new KeyboardEvent('keydown', {
      bubbles: true,
      cancelable: true,
      key: 'F11',
    });

    doc.dispatchEvent(event);
    getFullscreenButton().click();
    await fixture.whenStable();

    expect(event.defaultPrevented).toBe(false);
    expect(requestFullscreenSpy).not.toHaveBeenCalled();
    expect(exitFullscreenSpy).not.toHaveBeenCalled();
  });

  it('should sync state when fullscreen exits externally (e.g. Esc)', async () => {
    getFullscreenButton().click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(getFullscreenButton().getAttribute('aria-pressed')).toBe('true');

    fullscreenElement = null;
    doc.dispatchEvent(new Event('fullscreenchange'));
    fixture.detectChanges();

    expect(getFullscreenButton().getAttribute('aria-pressed')).toBe('false');
    expect(getFullscreenIcon().classList.contains('mgc_fullscreen_line')).toBe(
      true,
    );
  });
});
