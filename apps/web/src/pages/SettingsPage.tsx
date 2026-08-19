import { useState } from 'react';
import { AppShell } from '../components/layout/AppShell';
import { useAuthStore } from '../stores/authStore';
import { useUIStore } from '../stores/uiStore';
import { users } from '@social/supabase-client';
import { User, Shield, Bell, Palette, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

type SettingsTab = 'account' | 'privacy' | 'notifications' | 'appearance';

export function SettingsPage() {
  const { user, setUser } = useAuthStore();
  const { theme, setTheme } = useUIStore();
  const [activeTab, setActiveTab] = useState<SettingsTab>('account');
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [website, setWebsite] = useState(user?.website || '');
  const [isPrivate, setIsPrivate] = useState(user?.is_private || false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!user) return;
    setIsSaving(true);
    try {
      const updated = await users.update(user.id, { name, bio, website } as any);
      setUser(updated);
      toast.success('Perfil actualizado');
    } catch {
      toast.error('Error al actualizar');
    } finally {
      setIsSaving(false);
    }
  };

  const tabs = [
    { id: 'account' as const, label: 'Cuenta', icon: User },
    { id: 'privacy' as const, label: 'Privacidad', icon: Shield },
    { id: 'notifications' as const, label: 'Notificaciones', icon: Bell },
    { id: 'appearance' as const, label: 'Apariencia', icon: Palette },
  ];

  return (
    <AppShell>
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Configuración</h1>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === 'account' && (
          <div className="card space-y-4">
            <h2 className="text-lg font-semibold">Información de la Cuenta</h2>
            
            <div>
              <label className="block text-sm font-medium mb-1">Nombre</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Biografía</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="input-field"
                rows={3}
                maxLength={150}
              />
              <p className="text-sm text-gray-500 mt-1">{bio.length}/150</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Sitio Web</label>
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="input-field"
                placeholder="https://..."
              />
            </div>

            <button onClick={handleSave} disabled={isSaving} className="btn-primary">
              {isSaving ? 'Guardando...' : 'Guardar Cambios'}
            </button>
          </div>
        )}

        {activeTab === 'privacy' && (
          <div className="card space-y-4">
            <h2 className="text-lg font-semibold">Privacidad</h2>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Cuenta Privada</p>
                <p className="text-sm text-gray-500">
                  Solo tus seguidores pueden ver tus publicaciones
                </p>
              </div>
              <button
                onClick={() => setIsPrivate(!isPrivate)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  isPrivate ? 'bg-primary-500' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transform transition-transform ${
                    isPrivate ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="card space-y-4">
            <h2 className="text-lg font-semibold">Notificaciones</h2>
            
            <div className="space-y-3">
              {['Me gusta en tus publicaciones', 'Comentarios', 'Nuevos seguidores', 'Mensajes'].map(
                (item) => (
                  <div key={item} className="flex items-center justify-between">
                    <p className="font-medium">{item}</p>
                    <button className="w-12 h-6 rounded-full bg-primary-500">
                      <div className="w-5 h-5 bg-white rounded-full transform translate-x-6" />
                    </button>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {activeTab === 'appearance' && (
          <div className="card space-y-4">
            <h2 className="text-lg font-semibold">Apariencia</h2>
            
            <div className="space-y-3">
              {(['light', 'dark', 'system'] as const).map((option) => (
                <button
                  key={option}
                  onClick={() => setTheme(option)}
                  className={`w-full p-4 rounded-lg text-left transition-colors ${
                    theme === option
                      ? 'bg-primary-50 dark:bg-primary-900/20 border-2 border-primary-500'
                      : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <p className="font-medium capitalize">
                    {option === 'light' ? 'Claro' : option === 'dark' ? 'Oscuro' : 'Sistema'}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
