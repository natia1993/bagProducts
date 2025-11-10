import { CommonModule, NgClass } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedService } from '../../app/servisec/search.service';

interface FaqItem {
  id: number;
  question: string;
  answer: string;
  isOpen?: boolean; // to track whether the answer is open or closed
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, NgClass, FormsModule],
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.scss']
})
export class FaqComponent {
  isGeneral: boolean = true;  // Initially show the General FAQ
  isSettingUp: boolean = false; // Initially hide Setting up FAQ
  text: string = '';  // Search text
  isFilter:boolean=false
  note:boolean=false
 showBag=inject(SharedService)
    get hideBag(): boolean {
    return !this.showBag.isBag;
  }
  generalQuest: FaqItem[] = [
    { id: 1, question: "What is an FAQ section", answer: "An FAQ section can be used to quickly answer common questions...", isOpen: false },
    { id: 2, question: "Why do FAQs matter?", answer: "FAQs are great for helping site visitors find quick answers...", isOpen: false },
    { id: 3, question: "Where can I add my FAQs?", answer: "FAQs can be added to any page on your site...", isOpen: false },
  ];

  settingUpQuest: FaqItem[] = [
    { id: 4, question: "How do I add a new question & answer?", answer: "To add a new FAQ follow these steps...", isOpen: false },
    { id: 5, question: "Can I insert an image, video, or GIF in my FAQ?", answer: "To add media, follow these steps...", isOpen: false },
    { id: 6, question: "How do I edit or remove the 'Frequently Asked Questions' title?", answer: "You can edit the title from the FAQ 'Settings' tab...", isOpen: false },
  ];

  filteredFaqs: FaqItem[] = [...this.generalQuest, ...this.settingUpQuest]; // For filtered questions

  generalFaq() {
    this.isGeneral = false;  // Show General FAQ
    this.isSettingUp = true; // Hide Setting Up FAQ
  }

  settingUp() {
    this.isSettingUp = false;  // Show Setting Up FAQ
    this.isGeneral = true;  // Hide General FAQ
  }
   allFaqs = [...this.generalQuest, ...this.settingUpQuest];

  toggleAnswer(id: number) {
    // First, we close all answers
   

    // Find the faq that was clicked
    const faq = this.allFaqs.find(faq => faq.id === id);

    if (faq) {
      // If the clicked faq is already open, close it
      if (faq.isOpen) {
        faq.isOpen = false;
      } else {
        // If it's closed, close all others and open the clicked one
        this.allFaqs.forEach(f => f.isOpen = false);
        faq.isOpen = true;
      }
    }
  }

  searchQuestion() {
    // Combine both arrays into one
    
    
    // If the search input is empty, show all items
    if (!this.text.trim()) {
       this.filteredFaqs = [...this.generalQuest, ...this.settingUpQuest]; // ან უბრალოდ this.allFaqs
       this.isFilter = false;
       this.isSettingUp=true;
     
      return;
    }
   
      this.isGeneral=false;
      this.isSettingUp=false;
      this.isFilter=true;
    

    // Filter the questions by checking if the text is in the question or the answer
    this.filteredFaqs = this.allFaqs.filter(faq => 
      faq.question.toLowerCase().includes(this.text.toLowerCase()) ||
      faq.answer.toLowerCase().includes(this.text.toLowerCase())
    );
     if (this.filteredFaqs.length === 0) {
    this.note = true;
  } else {
    this.note = false;
  }
    console.log(this.filteredFaqs)
  }
}
