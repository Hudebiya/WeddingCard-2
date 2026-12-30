import { useRef, useState } from 'react';
import SectionFloralDivider from './SectionFloralDivider';

export default function RsvpForm() {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [phase, setPhase] = useState('form');
  const [submittedName, setSubmittedName] = useState('');
  const [submittedAttendance, setSubmittedAttendance] = useState('');
  const nameInputRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const nextErrors = {};

    if (!trimmedName) nextErrors.name = 'Please enter your full name.';
    if (!attendance) nextErrors.attendance = 'Please choose Yes or No.';
    if (attendance === 'yes' && (!guestCount || Number(guestCount) < 1 || Number(guestCount) > 5)) {
      nextErrors.guests = 'Choose between 1 and 5 guests.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidField = nextErrors.name
        ? nameInputRef.current
        : document.getElementById(nextErrors.attendance ? 'attendance-yes' : 'guest-count');
      firstInvalidField?.focus();
      return;
    }

    setSubmittedName(trimmedName);
    setSubmittedAttendance(attendance);
    setPhase('sealing');
  };

  const handleEnvelopeAnimationEnd = (event) => {
    if (event.target === event.currentTarget && event.animationName === 'rsvp-envelope-fly') {
      setPhase('sealed');
    }
  };

  const handleSendAnother = () => {
    setName('');
    setAttendance('');
    setGuestCount('');
    setMessage('');
    setErrors({});
    setSubmittedName('');
    setSubmittedAttendance('');
    setPhase('form');
    requestAnimationFrame(() => nameInputRef.current?.focus());
  };

  return (
    <section id="rsvp" className="py-16 px-4 bg-ivory-50 dark:bg-stone-900 transition-colors text-center">
      <div className="max-w-sm mx-auto">
        
        <div className="rsvp-form-block">
          <div className="mb-5">
            <p className="rsvp-form-eyebrow">A note for the couple</p>
            <h3 className="rsvp-form-title">Kindly reply</h3>
            <SectionFloralDivider />
            <p className="rsvp-form-intro">Tuck your response into our little envelope.</p>
          </div>

          {phase === 'sealed' ? (
            <div className="rsvp-confirmation" role="status" aria-live="polite">
              <p className="rsvp-confirmation-message">
                {submittedAttendance === 'yes'
                  ? `Thank you, ${submittedName}! Your RSVP is sealed.`
                  : `Thank you, ${submittedName}. We'll miss you!`}
              </p>
              <button type="button" className="rsvp-send-another" onClick={handleSendAnother}>
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div
                className={`rsvp-envelope-scene${phase === 'sealing' ? ' is-sealing' : ''}`}
                onAnimationEnd={handleEnvelopeAnimationEnd}
              >
                <div className="rsvp-envelope" aria-hidden="true">
                  <div className="rsvp-envelope-front" />
                  <div className="rsvp-envelope-flap" />
                  <span className="rsvp-wax-seal">A&amp;Z</span>
                </div>

                <div className="rsvp-letter">
                  <fieldset className="rsvp-fields" disabled={phase === 'sealing'}>
                    <legend className="rsvp-letter-heading">Your reply</legend>

                    <div className="rsvp-field">
                      <label htmlFor="rsvp-name">
                        Full name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="rsvp-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(event) => {
                          setName(event.target.value);
                          setErrors((current) => ({ ...current, name: '' }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'rsvp-name-error' : undefined}
                        required
                      />
                      {errors.name && <span id="rsvp-name-error" className="rsvp-error" role="alert">{errors.name}</span>}
                    </div>

                    <fieldset
                      className="rsvp-attendance"
                      aria-describedby={errors.attendance ? 'rsvp-attendance-error' : undefined}
                    >
                      <legend>Will you attend? <span aria-hidden="true">*</span></legend>
                      <div className="rsvp-radio-options">
                        <label>
                          <input
                            id="attendance-yes"
                            type="radio"
                            name="attendance"
                            value="yes"
                            checked={attendance === 'yes'}
                            onChange={() => {
                              setAttendance('yes');
                              setErrors((current) => ({ ...current, attendance: '' }));
                            }}
                            aria-invalid={Boolean(errors.attendance)}
                            required
                          />
                          Yes
                        </label>
                        <label>
                          <input
                            id="attendance-no"
                            type="radio"
                            name="attendance"
                            value="no"
                            checked={attendance === 'no'}
                            onChange={() => {
                              setAttendance('no');
                              setGuestCount('');
                              setErrors((current) => ({
                                ...current,
                                attendance: '',
                                guests: '',
                              }));
                            }}
                            aria-invalid={Boolean(errors.attendance)}
                            required
                          />
                          No
                        </label>
                      </div>
                      {errors.attendance && (
                        <span id="rsvp-attendance-error" className="rsvp-error" role="alert">
                          {errors.attendance}
                        </span>
                      )}
                    </fieldset>

                    {attendance === 'yes' && (
                      <div className="rsvp-field">
                        <label htmlFor="guest-count">Number of guests <span aria-hidden="true">*</span></label>
                        <select
                          id="guest-count"
                          name="guestCount"
                          value={guestCount}
                          onChange={(event) => {
                            setGuestCount(event.target.value);
                            setErrors((current) => ({ ...current, guests: '' }));
                          }}
                          aria-invalid={Boolean(errors.guests)}
                          aria-describedby={errors.guests ? 'guest-count-error' : undefined}
                          required
                        >
                          <option value="" disabled>Select 1 to 5 guests</option>
                          {[1, 2, 3, 4, 5].map((count) => (
                            <option key={count} value={count}>{count}</option>
                          ))}
                        </select>
                        {errors.guests && <span id="guest-count-error" className="rsvp-error" role="alert">{errors.guests}</span>}
                      </div>
                    )}

                    <div className="rsvp-field">
                      <label htmlFor="rsvp-message">Message for the couple <span>(optional)</span></label>
                      <textarea
                        id="rsvp-message"
                        name="message"
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        maxLength={200}
                        rows={3}
                        aria-describedby="rsvp-message-count"
                      />
                      <span id="rsvp-message-count" className="rsvp-character-count">
                        {message.length}/200 characters
                      </span>
                    </div>

                    <button type="submit" className="rsvp-submit">
                      Seal my RSVP
                    </button>
                  </fieldset>
                </div>
              </div>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}