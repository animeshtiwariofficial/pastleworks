const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const open = menuToggle.classList.toggle('active');
  navLinks.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.style.overflow = open ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  });
});

document.querySelectorAll('.faq-item button').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const open = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
  });
});

const policyContent = {
  privacy: {
    title: 'Privacy Policy',
    body: `
      <p>PastleWorks respects your privacy. This policy explains how information submitted through our website or direct communications may be handled.</p>
      <h3>Information We Collect</h3>
      <p>We may receive information you provide directly, such as your name, email address, project details, and other details needed to respond to an inquiry.</p>
      <h3>How We Use Information</h3>
      <p>Information is used to communicate with you, respond to requests, prepare proposals, deliver agreed services, and maintain relevant business records.</p>
      <h3>Sharing and Retention</h3>
      <p>We do not sell personal information. Information may be shared with necessary service providers only where required to operate or deliver a service. Records are retained only for as long as reasonably necessary.</p>
      <h3>Contact</h3>
      <p>For privacy questions or requests, contact hello@pastleworks.com.</p>`
  },
  terms: {
    title: 'Terms & Conditions',
    body: `
      <p>By using this website or engaging PastleWorks for services, you agree to use our content and services lawfully and in good faith.</p>
      <h3>Website Content</h3>
      <p>Website content is provided for general information and may be updated without notice. It does not constitute a binding offer or professional agreement.</p>
      <h3>Project Agreements</h3>
      <p>Scope, fees, payment terms, revisions, timelines, ownership, and deliverables for a project are governed by the written proposal or agreement accepted for that project.</p>
      <h3>Acceptable Use</h3>
      <p>You must not misuse the website, attempt unauthorized access, distribute harmful code, or reproduce studio materials without permission.</p>
      <h3>Limitation</h3>
      <p>PastleWorks is not responsible for losses resulting from unlawful use of the website or from reliance on non-specific website content.</p>`
  },
  refund: {
    title: 'Refund & Cancellation Policy',
    body: `
      <p>Project cancellation and refund terms are based on the status of the work and the written agreement for that engagement.</p>
      <h3>Cancellation</h3>
      <p>Either party may request cancellation in writing. Where project materials or work have already been completed, charges may apply for completed work and approved expenses.</p>
      <h3>Refunds</h3>
      <p>Advance payments cover reserved time and project initiation. Refund eligibility, if any, is assessed according to the signed proposal and the stage of work at cancellation.</p>
      <h3>Changes and Revisions</h3>
      <p>Scope changes or additional revisions may affect pricing and scheduling. They will be confirmed before additional work begins.</p>
      <h3>Questions</h3>
      <p>For a cancellation or billing question, contact hello@pastleworks.com.</p>`
  },
  copyright: {
    title: 'Copyright Policy',
    body: `
      <p>Unless otherwise agreed in writing, PastleWorks retains copyright in its original concepts, processes, source files, and unpublished work created for clients.</p>
      <h3>Client Usage Rights</h3>
      <p>Upon full payment and as specified in the project agreement, clients receive the usage rights explicitly granted for the approved final deliverables.</p>
      <h3>Restrictions</h3>
      <p>PastleWorks materials may not be copied, resold, redistributed, altered as a new commercial design, or used beyond the agreed scope without permission.</p>
      <h3>Portfolio Use</h3>
      <p>We may feature completed work in our portfolio or case studies unless a written confidentiality or non-disclosure agreement provides otherwise.</p>
      <h3>Copyright Concerns</h3>
      <p>To report a copyright concern or request usage permission, contact hello@pastleworks.com.</p>`
  }
};

const modal = document.querySelector('#policy-modal');
const policyTitle = document.querySelector('#policy-title');
const policyBody = document.querySelector('#policy-body');

document.querySelectorAll('[data-policy]').forEach(button => {
  button.addEventListener('click', () => {
    const policy = policyContent[button.dataset.policy];
    policyTitle.textContent = policy.title;
    policyBody.innerHTML = policy.body;
    modal.showModal();
  });
});

document.querySelector('.modal-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => {
  if (event.target === modal) modal.close();
});

const heroArt = document.querySelector('.hero-art');
const mockups = document.querySelectorAll('[data-depth]');
if (window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('mousemove', event => {
    const x = (event.clientX / window.innerWidth - .5) * 12;
    const y = (event.clientY / window.innerHeight - .5) * 12;
    mockups.forEach(mockup => {
      const depth = Number(mockup.dataset.depth);
      mockup.style.marginLeft = `${x * depth / 12}px`;
      mockup.style.marginTop = `${y * depth / 12}px`;
    });
  });
}
