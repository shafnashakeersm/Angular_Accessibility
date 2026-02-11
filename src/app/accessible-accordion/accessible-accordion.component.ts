import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';

interface AccordionItem {
  title: string;
  content: string;
  expanded: boolean;
}

@Component({
  selector: 'app-accessible-accordion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './accessible-accordion.component.html',
  styleUrls: ['./accessible-accordion.component.css']
})
export class AccessibleAccordionComponent {

  items: AccordionItem[] = [
    {
      title: 'What is Angular?',
      content: 'Angular is a TypeScript-based frontend framework developed by Google.',
      expanded: false
    },
    {
      title: 'What is Accessibility?',
      content: 'Accessibility ensures applications are usable by people with disabilities.',
      expanded: false
    },
    {
      title: 'What is ARIA?',
      content: 'ARIA provides semantic meaning to assistive technologies like screen readers.',
      expanded: false
    }
  ];

  @ViewChildren('accordionButton') buttons!: QueryList<ElementRef<HTMLButtonElement>>;

  toggleItem(index: number) {
    this.items[index].expanded = !this.items[index].expanded;
  }

  closeAll() {
    this.items.forEach(item => item.expanded = false);
  }

  handleKeydown(event: KeyboardEvent, index: number) {
    const buttonsArray = this.buttons.toArray();

    switch (event.key) {

      case 'Enter':
      case ' ':
        event.preventDefault();
        this.toggleItem(index);
        break;

      case 'Escape':
        this.closeAll();
        buttonsArray[index].nativeElement.focus();
        break;

      case 'ArrowDown':
        event.preventDefault();
        const nextIndex = (index + 1) % buttonsArray.length;
        buttonsArray[nextIndex].nativeElement.focus();
        break;

      case 'ArrowUp':
        event.preventDefault();
        const prevIndex = (index - 1 + buttonsArray.length) % buttonsArray.length;
        buttonsArray[prevIndex].nativeElement.focus();
        break;
    }
  }
}
