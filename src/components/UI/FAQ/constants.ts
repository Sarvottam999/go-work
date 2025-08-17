type FAQItem = {
  question: string;
  answer: string;
};

export const desktopHeaderPhrase = ['Frequently asked', 'questions'];
export const mobileHeaderPhrase = ['Frequently', 'asked', 'questions'];

export const animate = {
  initial: {
    y: '100%',
    opacity: 0,
  },
  open: (i: number) => ({
    y: '0%',
    opacity: 1,
    transition: { duration: 1, delay: 0.1 * i, ease: [0.33, 1, 0.68, 1] },
  }),
};

export const faqData: FAQItem[] = [
  {
    question: 'How do I join a project?',
    answer:
      'Simply click the "I’m Doing It" button on any open project. You can start working instantly and share your progress in real time.',
  },
  {
    question: 'How are freelancers selected?',
    answer:
      'Clients choose based on your actual progress and output, not just proposals. This ensures a fair and transparent selection process.',
  },
  {
    question: 'Do I need to pay to participate?',
    answer:
      'No, joining projects and showcasing your work is completely free. There are no hidden fees for freelancers.',
  },
  {
    question: 'Can clients remove a freelancer mid-project?',
    answer:
      'Yes, if a freelancer isn’t updating progress, clients can release them and select another participant to keep the project moving.',
  },
  {
    question: 'How do clients post a project?',
    answer:
      'Clients can create a project by filling out a simple form with details, deadlines, and expectations. Once live, freelancers can immediately start working.',
  },
  {
    question: 'Can multiple freelancers work on the same project?',
    answer:
      'Yes, multiple freelancers can start at the same time. The client then picks the most suitable freelancer based on real-time progress.',
  },
  {
    question: 'Is there a progress deadline for freelancers?',
    answer:
      'Yes, freelancers must update their progress regularly. Failure to update may result in removal from the project so others can take over.',
  },
  {
    question: 'How do clients ensure quality work?',
    answer:
      'Clients can monitor live updates, review submitted progress, and switch to another freelancer if quality or consistency isn’t met.',
  },
  {
    question: 'Can clients hire more than one freelancer?',
    answer:
      'Yes, clients may choose to continue with more than one freelancer if they want diverse outputs or faster delivery.',
  },
  {
    question: 'What happens after a project is completed?',
    answer:
      'Once the freelancer completes the work, the client reviews it. If satisfied, the project is marked as complete and closed.',
  },
];
