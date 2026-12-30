import { Component } from '@angular/core';

type SendState = 'idle' | 'sending' | 'success' | 'error';

interface SocialLink {
  kind: 'github' | 'linkedin' | 'facebook' | 'x';
  label: string;
  url: string; // an empty url shows the icon but it is not clickable
}

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  /**
   * Free access key from https://web3forms.com (enter your email, the key arrives by mail).
   * It is meant to be public: it can only send messages to your own inbox.
   */
  private readonly accessKey = '2ae3accc-95e1-46ca-9c01-191fd4d611b3';

  readonly email = 'subhadeep.pal1999@gmail.com';
  readonly location = 'Bengaluru, India';

  readonly interests = ['Job opportunity', 'Project work', 'Question', 'Other'];

  // Keep in sync with the social links in the sidebar (profile.component.ts).
  readonly socials: SocialLink[] = [
    { kind: 'github', label: 'GitHub', url: 'https://github.com/Subhadeep075' },
    { kind: 'linkedin', label: 'LinkedIn', url: '' },
    { kind: 'facebook', label: 'Facebook', url: '' },
    { kind: 'x', label: 'X (Twitter)', url: '' }
  ];

  // Same text as the testimonial on the Home page.
  readonly quote = {
    name: 'Sanjay Mallik',
    image: '/assets/SanjayAdityaMallik.png',
    text: 'A skilled professional with strong technical expertise, excellent problem-solving abilities, and a collaborative approach to delivering quality solutions. His dedication, communication, and teamwork make him a valuable asset to any organization.'
  };

  state: SendState = 'idle';
  errorMessage = '';

  scrollToForm(): void {
    const form = document.getElementById('contact-form');
    form?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => document.getElementById('contact-name')?.focus({ preventScroll: true }), 400);
  }

  async submit(event: Event, form: HTMLFormElement): Promise<void> {
    event.preventDefault();
    if (this.state === 'sending') {
      return;
    }

    if (this.accessKey.startsWith('PASTE_')) {
      this.fail('The form is not connected yet. Please email me directly instead.');
      console.warn('Contact form: add your Web3Forms access key in contact.component.ts.');
      return;
    }

    const data = new FormData(form);
    const interest = String(data.get('interest') || 'Other');

    this.state = 'sending';
    this.errorMessage = '';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: this.accessKey,
          subject: 'New portfolio message: ' + interest,
          from_name: 'Portfolio contact form',
          interest,
          budget: String(data.get('budget') || ''),
          name: String(data.get('name') || ''),
          email: String(data.get('email') || ''),
          message: String(data.get('message') || ''),
          botcheck: data.get('botcheck') ? 'true' : ''
        })
      });
      const result = await response.json();

      if (response.ok && result.success) {
        this.state = 'success';
        form.reset();
      } else {
        this.fail('Sorry, the message could not be sent. Please try again, or email me directly.');
      }
    } catch {
      this.fail('Sorry, the message could not be sent. Please check your connection, or email me directly.');
    }
  }

  private fail(message: string): void {
    this.state = 'error';
    this.errorMessage = message;
  }
}
