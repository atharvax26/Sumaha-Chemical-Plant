import { useState } from 'react';
import { Building2, Info, Save, SlidersHorizontal, Sparkles, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { PageHeader, Field } from './common';
import { DemoBanner } from './shell';
import { usePlant } from './store';
import { useLocale } from './localization';

export function SettingsPage() {
  const { log } = usePlant();
  const { language, setLanguage, t } = useLocale();
  const [tab, setTab] = useState('Profile');
  const [notifications, setNotifications] = useState(true);
  const [profile, setProfile] = useState({ name: 'Demo Administrator', email: '', designation: 'Administrator' });
  const [business, setBusiness] = useState({
    name: 'Sumaha Speciality Chemicals',
    address: 'Pawne, Navi Mumbai, Maharashtra, India',
    contact: '',
    unit: 'kg',
  });
  const [date, setDate] = useState('DD MMM YYYY');
  const [pageSize, setPageSize] = useState('8');
  const tabs = [
    { name: 'Profile', icon: UserRound },
    { name: 'Business information', icon: Building2 },
    { name: 'Preferences', icon: SlidersHorizontal },
    { name: 'AI service status', icon: Sparkles },
    { name: 'System information', icon: Info },
  ];

  const serviceRows: [string, string][] =
    tab === 'AI service status'
      ? [
          ['Text assistant', 'Demo responses only'],
          ['Document intelligence', 'Not connected · Manual review'],
          ['Last successful AI request', 'Not available'],
        ]
      : [
          ['Application version', '1.0.0 · Frontend demo'],
          ['Backend connection', 'Not connected'],
          ['Data storage', 'Temporary session memory'],
          ['Authentication', 'Not connected'],
          ['Frontend environment', 'Demo'],
        ];

  return (
    <>
      <PageHeader title="Settings" description="Manage your profile, business details, and workspace preferences." />
      <DemoBanner />
      <div className="settings-layout">
        <nav className="settings-nav">
          {tabs.map((item) => (
            <Button key={item.name} variant={tab === item.name ? 'secondary' : 'ghost'} onClick={() => setTab(item.name)}>
              <item.icon />
              {t(item.name)}
            </Button>
          ))}
        </nav>
        <section className="panel settings-body">
          <h2>{t(tab)}</h2>
          {tab === 'Profile' || tab === 'Business information' || tab === 'Preferences' ? (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                log('Settings', 'Settings saved', tab);
                toast.success(t('Settings saved for this demo session'));
              }}
            >
              {tab === 'Profile' ? (
                <>
                  <div className="avatar mb-6">DA</div>
                  <div className="form-grid">
                    <Field label="Name *">
                      <input required value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} />
                    </Field>
                    <Field label="Email">
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(event) => setProfile({ ...profile, email: event.target.value })}
                        placeholder={t('Your email address')}
                      />
                    </Field>
                    <Field label="Designation" wide>
                      <input
                        value={profile.designation}
                        onChange={(event) => setProfile({ ...profile, designation: event.target.value })}
                      />
                    </Field>
                  </div>
                </>
              ) : tab === 'Business information' ? (
                <div className="form-grid">
                  <Field label="Company name *" wide>
                    <input required value={business.name} onChange={(event) => setBusiness({ ...business, name: event.target.value })} />
                  </Field>
                  <Field label="Address" wide>
                    <textarea value={business.address} onChange={(event) => setBusiness({ ...business, address: event.target.value })} />
                  </Field>
                  <Field label="Contact information">
                    <input
                      value={business.contact}
                      placeholder={t('Not supplied')}
                      onChange={(event) => setBusiness({ ...business, contact: event.target.value })}
                    />
                  </Field>
                  <Field label="Default unit">
                    <select value={business.unit} onChange={(event) => setBusiness({ ...business, unit: event.target.value })}>
                      {['kg', 'litres', 'tonnes', 'drums'].map((unit) => (
                        <option key={unit}>{unit}</option>
                      ))}
                    </select>
                  </Field>
                </div>
              ) : (
                <>
                  <div className="form-grid">
                    <Field label="Date format">
                      <select value={date} onChange={(event) => setDate(event.target.value)}>
                        <option>DD MMM YYYY</option>
                        <option>DD/MM/YYYY</option>
                        <option>YYYY-MM-DD</option>
                      </select>
                    </Field>
                    <Field label="Preferred table page size">
                      <select value={pageSize} onChange={(event) => setPageSize(event.target.value)}>
                        <option>8</option>
                        <option>16</option>
                        <option>24</option>
                      </select>
                    </Field>
                    <Field label="Language">
                      <select
                        aria-label={t('Language')}
                        value={language}
                        onChange={(event) => setLanguage(event.target.value as 'English' | 'Marathi')}
                      >
                        <option value="English">{t('English')}</option>
                        <option value="Marathi">{t('Marathi')}</option>
                      </select>
                    </Field>
                  </div>
                  <div className="settings-status">
                    <span>{t('Notification preference')}</span>
                    <Switch checked={notifications} onCheckedChange={setNotifications} aria-label={t('Notification preference')} />
                  </div>
                  <p className="form-note">{t('Language applies to translated workspace labels for this demo session.')}</p>
                </>
              )}
              <div className="form-actions">
                <Button>
                  <Save />
                  {t('Save changes')}
                </Button>
              </div>
            </form>
          ) : (
            <>
              {serviceRows.map(([label, value]) => (
                <div className="settings-status" key={label}>
                  <span>{t(label)}</span>
                  <span className="text-muted-foreground">{t(value)}</span>
                </div>
              ))}
              <p className="form-note">
                {t('No live services, API keys, or database are connected to this demonstration.')}
              </p>
            </>
          )}
        </section>
      </div>
    </>
  );
}