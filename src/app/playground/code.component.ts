import { Component, computed, input } from '@angular/core';
import { tokenize, type CodeLanguage } from './highlight';

/** Colors a code string by the kind of each run. The host is the code element itself. */
@Component({
  standalone: true,
  selector: 'code[appCode]',
  template: `@for (token of tokens(); track $index) {
    <span [class]="'tok-' + token.kind">{{ token.text }}</span>
  }`,
  styleUrl: './code.component.scss',
})
export class CodeComponent {
  readonly appCode = input.required<string>();
  readonly lang = input.required<CodeLanguage>();

  readonly tokens = computed(() => tokenize(this.appCode(), this.lang()));
}
