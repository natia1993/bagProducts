import { Injectable } from '@angular/core';
interface FaqItem {
  id: number;
  question: string;
  answer: string;
  isOpen?: boolean; // to track whether the answer is open or closed
}

@Injectable({
  providedIn: 'root'
})
export class ArrayService {

  constructor() { }
   settingUpQuest : FaqItem[] = [
    { id: 1, question: "What is an FAQ section", answer: "An FAQ section can be used to quickly answer common questions...", isOpen: false },
    { id: 2, question: "Why do FAQs matter?", answer: "FAQs are great for helping site visitors find quick answers...", isOpen: false },
    { id: 3, question: "Where can I add my FAQs?", answer: "FAQs can be added to any page on your site...", isOpen: false },
  ];

  generalQuest: FaqItem[] = [
    { id: 4, question: "How do I add a new question & answer?", answer: "To add a new FAQ follow these steps...", isOpen: false },
    { id: 5, question: "Can I insert an image, video, or GIF in my FAQ?", answer: "To add media, follow these steps...", isOpen: false },
    { id: 6, question: "How do I edit or remove the 'Frequently Asked Questions' title?", answer: "You can edit the title from the FAQ 'Settings' tab...", isOpen: false },
  ];
}
