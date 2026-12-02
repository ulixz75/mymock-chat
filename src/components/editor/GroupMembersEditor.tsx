import React, { useState } from 'react';
import { GroupConfig, GroupMember } from '../../types';
import { AVATAR_PRESETS } from '../../data/avatars';
import { WHATSAPP_MEMBER_COLORS, createIllustratedAvatar } from '../../data/whatsappGroup';
import {
  Users,
  Upload,
  Plus,
  Trash2,
  Crown,
  Search,
  Sparkles,
  MessageSquarePlus,
  Image as ImageIcon,
} from 'lucide-react';

interface Props {
  groupConfig: GroupConfig;
  statusText: string;
  onChangeGroupConfig: (updates: Partial<GroupConfig>) => void;
  onChangeStatusText: (statusText: string) => void;
  onComposeAsMember?: (memberId: string) => void;
}

export const GroupMembersEditor: React.FC<Props> = ({
  groupConfig,
  statusText,
  onChangeGroupConfig,
  onChangeStatusText,
  onComposeAsMember,
}) => {
  const [search, setSearch] = useState('');
  const [expandedAvatarMemberId, setExpandedAvatarMemberId] = useState<string | null>(null);

  const handleGroupIconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangeGroupConfig({ groupIcon: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleMemberAvatarUpload = (memberId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateMember(memberId, { avatar: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const updateMember = (memberId: string, updates: Partial<GroupMember>) => {
    onChangeGroupConfig({
      members: groupConfig.members.map((m) => (m.id === memberId ? { ...m, ...updates } : m)),
    });
  };

  const handleAddMember = () => {
    const index = groupConfig.members.length + 1;
    const color = WHATSAPP_MEMBER_COLORS[index % WHATSAPP_MEMBER_COLORS.length];
    const initials = `M${index}`;
    const newMember: GroupMember = {
      id: `member-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      name: `Estudiante ${index}`,
      avatar: createIllustratedAvatar(initials, '#1e293b', '#475569', '#f1c27d', '#0f172a', color, false),
      color,
      role: 'member',
    };
    onChangeGroupConfig({
      members: [...groupConfig.members, newMember],
    });
  };

  const handleDeleteMember = (memberId: string) => {
    if (groupConfig.members.length <= 1) return;
    onChangeGroupConfig({
      members: groupConfig.members.filter((m) => m.id !== memberId),
    });
  };

  const filteredMembers = groupConfig.members.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase().trim())
  );

  return (
    <div className="space-y-4">
      {/* Group Icon & Name Card */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-3.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-emerald-400" /> Grupo de WhatsApp
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
            {groupConfig.members.length} miembros
          </span>
        </div>

        {/* Group Icon Upload & Preview */}
        <div className="flex items-center space-x-3">
          <div className="relative group shrink-0">
            <img
              src={groupConfig.groupIcon}
              alt={groupConfig.groupName}
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-full object-cover ring-2 ring-emerald-500/50 bg-slate-800"
            />
            <label className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
              <Upload className="w-4 h-4 text-white" />
              <input
                type="file"
                accept="image/*"
                onChange={handleGroupIconUpload}
                className="hidden"
              />
            </label>
          </div>

          <div className="flex-1 space-y-1.5">
            <label className="inline-flex px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg border border-slate-700 cursor-pointer items-center space-x-1.5 transition-colors">
              <Upload className="w-3.5 h-3.5 text-emerald-400" />
              <span>Cambiar Icono del Grupo</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleGroupIconUpload}
                className="hidden"
              />
            </label>
            <input
              type="text"
              value={groupConfig.groupIcon.startsWith('data:') ? '' : groupConfig.groupIcon}
              onChange={(e) => {
                if (e.target.value.trim()) onChangeGroupConfig({ groupIcon: e.target.value.trim() });
              }}
              placeholder="O pega URL de icono del grupo..."
              className="w-full px-2.5 py-1 bg-slate-950 border border-slate-800 rounded-lg text-[11px] text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Group Name & Subtitle */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[11px] font-medium text-slate-400 mb-1">
              Nombre del Grupo
            </label>
            <input
              type="text"
              value={groupConfig.groupName}
              onChange={(e) => onChangeGroupConfig({ groupName: e.target.value })}
              className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-emerald-500"
              placeholder="Ej. Calculus 323"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[11px] font-medium text-slate-400">
                Subtítulo (opcional)
              </label>
              {statusText && (
                <button
                  onClick={() => onChangeStatusText('')}
                  className="text-[10px] text-emerald-400 hover:underline"
                >
                  Auto miembros
                </button>
              )}
            </div>
            <input
              type="text"
              value={statusText}
              onChange={(e) => onChangeStatusText(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-emerald-500"
              placeholder={`${groupConfig.members.length} miembros...`}
            />
          </div>
        </div>
      </div>

      {/* Group Members List & Photo/Name/Role Editor */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Miembros y Fotos ({groupConfig.members.length})
          </span>
          <button
            onClick={handleAddMember}
            className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg flex items-center gap-1 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Añadir Miembro
          </button>
        </div>

        {/* Search members */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar miembro por nombre..."
            className="w-full pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Members List */}
        <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
          {filteredMembers.map((member) => {
            const isHost = member.role === 'host';
            const isExpanded = expandedAvatarMemberId === member.id;

            return (
              <div
                key={member.id}
                className={`p-2.5 rounded-xl border transition-colors space-y-2 ${
                  isHost
                    ? 'bg-emerald-950/25 border-emerald-500/40'
                    : 'bg-slate-950/70 border-slate-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {/* Clickable Avatar to Upload Photo */}
                  <div className="relative group shrink-0">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-slate-700 bg-slate-800"
                    />
                    <label
                      className="absolute inset-0 bg-black/65 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity"
                      title="Subir foto"
                    >
                      <Upload className="w-3.5 h-3.5 text-white" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleMemberAvatarUpload(member.id, e)}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Member Name & Role */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={member.name}
                        onChange={(e) => updateMember(member.id, { name: e.target.value })}
                        className="flex-1 min-w-0 px-2 py-1 bg-slate-900 border border-slate-800 rounded text-xs font-semibold focus:outline-none focus:border-emerald-500"
                        style={{ color: member.color }}
                      />
                      <select
                        value={member.role || 'member'}
                        onChange={(e) =>
                          updateMember(member.id, {
                            role: e.target.value as GroupMember['role'],
                          })
                        }
                        className="px-1.5 py-1 bg-slate-900 border border-slate-800 rounded text-[10.5px] text-slate-200 focus:outline-none"
                        title="Rol en el grupo"
                      >
                        <option value="host">Host / Admin</option>
                        <option value="admin">Admin</option>
                        <option value="member">Miembro</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      {/* Quick Color Picker */}
                      <div className="flex items-center gap-1 flex-wrap">
                        {WHATSAPP_MEMBER_COLORS.slice(0, 7).map((color) => (
                          <button
                            key={color}
                            type="button"
                            onClick={() => updateMember(member.id, { color })}
                            className={`w-3.5 h-3.5 rounded-full border ${
                              member.color === color
                                ? 'border-white scale-110'
                                : 'border-transparent opacity-70 hover:opacity-100'
                            }`}
                            style={{ backgroundColor: color }}
                            title="Color del nombre"
                          />
                        ))}
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <label
                          className="px-1.5 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-[10px] cursor-pointer flex items-center gap-1"
                          title="Subir foto desde dispositivo"
                        >
                          <Upload className="w-2.5 h-2.5 text-emerald-400" />
                          <span>Foto</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleMemberAvatarUpload(member.id, e)}
                            className="hidden"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedAvatarMemberId(isExpanded ? null : member.id)
                          }
                          className={`px-1.5 py-0.5 rounded text-[10px] flex items-center gap-1 ${
                            isExpanded
                              ? 'bg-indigo-600 text-white'
                              : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                          }`}
                          title="URL o avatares sugeridos"
                        >
                          <ImageIcon className="w-2.5 h-2.5" />
                          <span>Galería</span>
                        </button>
                        {onComposeAsMember && (
                          <button
                            type="button"
                            onClick={() => onComposeAsMember(member.id)}
                            className="px-1.5 py-0.5 bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-300 border border-emerald-500/30 rounded text-[10px] flex items-center gap-0.5"
                            title="Escribir mensaje como este miembro"
                          >
                            <MessageSquarePlus className="w-2.5 h-2.5" />
                            <span>Chat</span>
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={groupConfig.members.length <= 1}
                          onClick={() => handleDeleteMember(member.id)}
                          className="p-1 text-slate-500 hover:text-rose-400 disabled:opacity-30"
                          title="Eliminar miembro"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {isHost && (
                  <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-medium pl-12">
                    <Crown className="w-3 h-3" /> Host principal del grupo
                  </div>
                )}

                {/* Expanded Avatar URL + Presets */}
                {isExpanded && (
                  <div className="pt-2 border-t border-slate-800/80 space-y-2">
                    <input
                      type="text"
                      value={member.avatar.startsWith('data:') ? '' : member.avatar}
                      onChange={(e) => {
                        if (e.target.value.trim()) {
                          updateMember(member.id, { avatar: e.target.value.trim() });
                        }
                      }}
                      placeholder="Pega URL de foto de perfil..."
                      className="w-full px-2.5 py-1 bg-slate-900 border border-slate-800 rounded text-[11px] text-slate-200 focus:outline-none focus:border-emerald-500"
                    />
                    <div className="grid grid-cols-5 gap-1.5">
                      {AVATAR_PRESETS.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => {
                            updateMember(member.id, { avatar: preset.url });
                            setExpandedAvatarMemberId(null);
                          }}
                          className="rounded-full overflow-hidden hover:ring-2 hover:ring-emerald-400 transition-all"
                          title={preset.name}
                        >
                          <img
                            src={preset.url}
                            alt={preset.name}
                            referrerPolicy="no-referrer"
                            className="w-8 h-8 rounded-full object-cover mx-auto"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
