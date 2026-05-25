import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the task manager heading', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('Task Manager');
    expect(compiled.textContent).toContain('Adicionar atividade');
  });

  it('should add a task through the form', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const titleInput = compiled.querySelector<HTMLInputElement>('input[formControlName="title"]');
    const submitButton = compiled.querySelector<HTMLButtonElement>('.primary-button');

    titleInput!.value = 'Apresentar projeto Angular';
    titleInput!.dispatchEvent(new Event('input'));
    submitButton!.click();
    fixture.detectChanges();

    expect(compiled.textContent).toContain('Apresentar projeto Angular');
  });
});
