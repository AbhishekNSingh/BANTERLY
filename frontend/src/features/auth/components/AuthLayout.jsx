const SAMPLE_MESSAGES = [
  {
    id: 1,
    sender: 'Maya',
    text: 'Are we still on for the design sync at 4?',
    time: '3:42 PM',
    outgoing: false,
  },
  {
    id: 2,
    sender: 'You',
    text: 'Yes! Wrapping up the last screen now.',
    time: '3:43 PM',
    outgoing: true,
  },
  {
    id: 3,
    sender: 'Maya',
    text: 'Awesome, see you in a few.',
    time: '3:44 PM',
    outgoing: false,
  },
];

export function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="grid min-h-screen w-full grid-cols-1 bg-background lg:grid-cols-2">
      <aside className="hidden flex-col justify-between border-r border-border bg-surface p-12 lg:flex">
        <div>
          <span className="text-2xl font-semibold tracking-tight text-text">Banterly</span>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-col gap-4">
          {SAMPLE_MESSAGES.map((message) => (
            <div
              key={message.id}
              className={`flex flex-col gap-2 ${message.outgoing ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  message.outgoing
                    ? 'bg-primary text-white'
                    : 'border border-border bg-background text-text'
                }`}
              >
                {message.text}
              </div>
              <span className="px-2 text-xs text-muted">
                {message.outgoing ? message.time : `${message.sender} · ${message.time}`}
              </span>
            </div>
          ))}
        </div>

        <p className="text-sm text-muted">Quiet, fast conversations with your people.</p>
      </aside>

      <main className="flex min-h-screen w-full items-center justify-center p-6 sm:p-8 lg:p-12">
        <div className="flex w-full max-w-sm flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-xl font-semibold tracking-tight text-text lg:hidden">
              Banterly
            </span>
            <h1 className="text-2xl font-semibold tracking-tight text-text">{title}</h1>
            {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
