import React from 'react';
import { MockState, Message, GroupMember } from '../../types';
import { getGroupConfig, getGroupSubtitle } from '../../data/whatsappGroup';
import {
  ChevronLeft,
  Video,
  Phone,
  MoreVertical,
  Check,
  CheckCheck,
  Clock,
  Mic,
  Paperclip,
  Camera,
  Smile,
  Play,
  Pause,
  Lock,
} from 'lucide-react';

interface Props {
  state: MockState;
  onUpdateMessage?: (id: string, updates: Partial<Message>) => void;
  onSelectMessage?: (id: string) => void;
  selectedMessageId?: string | null;
}

export const WhatsAppGroupView: React.FC<Props> = ({
  state,
  onSelectMessage,
  selectedMessageId,
}) => {
  const isDark = state.theme === 'dark';
  const groupConfig = getGroupConfig(state);

  // WhatsApp authentic colors
  const headerBg = isDark ? 'bg-[#1f2c34]' : 'bg-[#008069]';
  const headerText = 'text-white';
  const chatBg = isDark ? 'bg-[#0b141a]' : 'bg-[#efeae2]';

  // Message bubbles
  const bubbleMe = isDark ? 'bg-[#005c4b] text-[#e9edef]' : 'bg-[#d9fdd3] text-[#111b21]';
  const bubbleOther = isDark ? 'bg-[#202c33] text-[#e9edef]' : 'bg-[#ffffff] text-[#111b21]';
  const timeColorMe = isDark ? 'text-[#8696a0]' : 'text-[#667781]';
  const timeColorOther = isDark ? 'text-[#8696a0]' : 'text-[#667781]';

  const resolveMember = (msg: Message): GroupMember => {
    if (msg.senderId) {
      const byId = groupConfig.members.find((m) => m.id === msg.senderId);
      if (byId) return byId;
    }
    if (msg.senderName) {
      const byName = groupConfig.members.find((m) => m.name === msg.senderName);
      if (byName) return byName;
    }
    return (
      groupConfig.members[0] || {
        id: 'fallback',
        name: msg.senderName || state.contact.name || 'Miembro',
        avatar: msg.senderAvatar || state.contact.avatar,
        color: '#53bdeb',
        role: 'member',
      }
    );
  };

  const renderStatusCheck = (status: Message['status']) => {
    switch (status) {
      case 'sending':
        return <Clock className="w-3 h-3 text-slate-400 inline ml-1" />;
      case 'sent':
        return <Check className="w-3.5 h-3.5 text-slate-400 inline ml-1" />;
      case 'delivered':
        return <CheckCheck className="w-3.5 h-3.5 text-slate-400 inline ml-1" />;
      case 'read':
        return <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb] inline ml-1" />;
      default:
        return null;
    }
  };

  const groupSubtitle =
    state.contact.statusText && state.contact.statusText !== 'en línea'
      ? state.contact.statusText
      : getGroupSubtitle(groupConfig);

  return (
    <div className={`w-full flex-1 flex flex-col font-sans relative select-none ${chatBg} overflow-hidden`}>
      {/* Optional WhatsApp Doodle Background Pattern */}
      {state.chat.chatWallpaper === 'whatsapp_pattern' && (
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-rule='evenodd'%3E%3Ccircle cx='10' cy='10' r='3'/%3E%3Cpath d='M40 20a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm20 30a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 50h10v2H20zm40-20h6v6h-6z'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '160px 160px',
          }}
        />
      )}

      {/* WhatsApp Group Header */}
      <div className={`w-full px-3 py-2 flex items-center justify-between ${headerBg} ${headerText} z-10 shadow-sm`}>
        <div className="flex items-center space-x-1.5 flex-1 min-w-0">
          <ChevronLeft className="w-6 h-6 -ml-1 text-white/90 shrink-0" />

          <div className="relative shrink-0">
            <img
              src={groupConfig.groupIcon || state.contact.avatar}
              alt={groupConfig.groupName}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover border border-white/15 bg-slate-800"
            />
          </div>

          <div className="flex flex-col min-w-0 ml-1.5 flex-1">
            <span className="font-semibold text-[15px] leading-tight truncate text-white">
              {groupConfig.groupName || state.contact.name}
            </span>
            <span className="text-[11px] leading-tight text-white/80 truncate">
              {groupSubtitle}
            </span>
          </div>
        </div>

        {/* Header Icons */}
        <div className="flex items-center space-x-3.5 pr-1 text-white/90 shrink-0">
          <Video className="w-5 h-5" />
          <Phone className="w-4.5 h-4.5" />
          <MoreVertical className="w-4.5 h-4.5" />
        </div>
      </div>

      {/* Chat Messages Body */}
      <div className="flex-1 p-3 overflow-y-auto z-10 flex flex-col">
        <div className="mt-auto space-y-2">
          {/* Encryption Notice */}
          {state.chat.showEncryptionNotice && (
            <div className="flex justify-center my-1">
              <div
                className={`px-3 py-1.5 rounded-lg text-center max-w-[88%] text-[11px] flex items-center justify-center space-x-1.5 shadow-xs ${
                  isDark ? 'bg-[#182229] text-[#ffd279]' : 'bg-[#ffeecd] text-[#54656f]'
                }`}
              >
                <Lock className="w-3 h-3 shrink-0" />
                <span>{state.chat.encryptionNoticeText}</span>
              </div>
            </div>
          )}

          {/* Date Header */}
          {state.chat.showDateHeader && (
            <div className="flex justify-center my-1.5">
              <div
                className={`px-3 py-1 rounded-md text-[11px] font-medium tracking-wide shadow-2xs uppercase ${
                  isDark ? 'bg-[#182229] text-[#8696a0]' : 'bg-[#ffffff] text-[#54656f]'
                }`}
              >
                {state.chat.dateHeaderText}
              </div>
            </div>
          )}

          {/* Messages */}
          {state.messages.map((msg, index) => {
            const isSystem = msg.sender === 'system' || msg.type === 'system';
            const isSelected = selectedMessageId === msg.id;

            if (isSystem) {
              return (
                <div
                  key={msg.id}
                  onClick={() => onSelectMessage?.(msg.id)}
                  className="flex justify-center my-1.5 cursor-pointer"
                >
                  <div
                    className={`px-3 py-1 rounded-lg text-[11px] text-center max-w-[85%] shadow-2xs ${
                      isDark ? 'bg-[#182229] text-[#8696a0]' : 'bg-white/90 text-[#54656f]'
                    } ${isSelected ? 'ring-2 ring-emerald-500/80' : ''}`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            }

            const isMe = msg.sender === 'me';
            const member = !isMe ? resolveMember(msg) : null;
            const prevMsg = index > 0 ? state.messages[index - 1] : null;
            const prevSameSender =
              !isMe &&
              prevMsg &&
              prevMsg.sender === 'other' &&
              prevMsg.type !== 'system' &&
              resolveMember(prevMsg).id === member?.id;

            const showSenderHeader = !isMe && !prevSameSender;

            return (
              <div
                key={msg.id}
                onClick={() => onSelectMessage?.(msg.id)}
                className={`flex items-start gap-1.5 group cursor-pointer transition-all ${
                  isMe ? 'justify-end' : 'justify-start'
                } ${msg.reactions && msg.reactions.length > 0 ? 'mb-2.5' : ''}`}
              >
                {/* Group Member Avatar on left */}
                {!isMe && (
                  <div className="w-7 shrink-0 pt-0.5">
                    {showSenderHeader && member && (
                      <img
                        src={member.avatar}
                        alt={member.name}
                        referrerPolicy="no-referrer"
                        className="w-7 h-7 rounded-full object-cover border border-white/10 shadow-xs bg-slate-800"
                      />
                    )}
                  </div>
                )}

                <div
                  className={`max-w-[80%] relative rounded-2xl px-3 py-1.5 shadow-xs transition-transform ${
                    isMe
                      ? `${bubbleMe} rounded-tr-xs`
                      : `${bubbleOther} ${showSenderHeader ? 'rounded-tl-xs' : ''}`
                  } ${isSelected ? 'ring-2 ring-emerald-500/80 scale-[1.01]' : ''}`}
                >
                  {/* Group Member Name + Host/Admin badge */}
                  {showSenderHeader && member && (
                    <div className="flex items-center justify-between gap-3 mb-0.5">
                      <span
                        className="text-[12px] font-bold leading-tight truncate"
                        style={{ color: isDark ? member.color : '#008069' }}
                      >
                        {member.name}
                      </span>
                      {(member.role === 'host' || member.role === 'admin') && (
                        <span
                          className={`text-[9.5px] font-semibold px-1.5 py-0.2 rounded shrink-0 ${
                            isDark
                              ? 'bg-emerald-500/15 text-emerald-300'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {member.role === 'host' ? 'Host · Admin' : 'Admin'}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Reply To Preview if exists */}
                  {msg.replyTo && (
                    <div
                      className={`mb-1.5 p-1.5 rounded-md border-l-4 text-xs ${
                        isDark
                          ? 'bg-black/20 border-emerald-500 text-white/80'
                          : 'bg-black/5 border-emerald-600 text-slate-700'
                      }`}
                    >
                      <div className="font-semibold text-[11px] text-emerald-500">
                        {msg.replyTo.senderName}
                      </div>
                      <div className="truncate text-[11px]">{msg.replyTo.text}</div>
                    </div>
                  )}

                  {/* Voice Note Message Type */}
                  {msg.type === 'voice' && (
                    <div className="flex items-center space-x-3 py-1 pr-1 min-w-[190px]">
                      <div className="w-9 h-9 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0 shadow-sm">
                        {msg.isVoicePlayed ? (
                          <Play className="w-4 h-4 ml-0.5" />
                        ) : (
                          <Pause className="w-4 h-4" />
                        )}
                      </div>

                      <div className="flex-1 flex flex-col justify-center">
                        {(() => {
                          const waveform =
                            msg.voiceWaveform && msg.voiceWaveform.length > 0
                              ? msg.voiceWaveform
                              : [40, 65, 85, 30, 90, 50, 75, 45, 95, 35, 60, 80, 55, 30, 70, 90, 45, 60];
                          const progressBars = Math.round(
                            ((msg.voiceProgress ?? 65) / 100) * waveform.length
                          );
                          return (
                            <div className="flex items-center gap-[2px] h-5">
                              {waveform.map((h, i) => (
                                <div
                                  key={i}
                                  className={`w-[3px] flex-1 max-w-[4px] rounded-full ${
                                    i < progressBars
                                      ? isDark
                                        ? 'bg-emerald-400'
                                        : 'bg-emerald-600'
                                      : isDark
                                      ? 'bg-white/30'
                                      : 'bg-slate-300'
                                  }`}
                                  style={{ height: `${h}%` }}
                                />
                              ))}
                            </div>
                          );
                        })()}

                        <div className="flex items-center justify-between text-[10.5px] opacity-75 mt-0.5">
                          <span>{msg.voiceDuration || '0:42'}</span>
                          <Mic
                            className={`w-3.5 h-3.5 ${
                              msg.isVoicePlayed ? 'text-emerald-400' : 'text-slate-400'
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Image Message Type */}
                  {msg.type === 'image' && msg.mediaUrl && (
                    <div className="mb-1 rounded-xl overflow-hidden max-h-64">
                      <img
                        src={msg.mediaUrl}
                        alt="Attachment"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-cover rounded-xl"
                      />
                    </div>
                  )}

                  {/* Text Content */}
                  {msg.text && (
                    <div className="text-[14px] leading-[1.38] break-words whitespace-pre-wrap">
                      {msg.text}
                    </div>
                  )}

                  {/* Bottom row: Time + Status Ticks */}
                  <div
                    className={`flex items-center justify-end space-x-1 text-[10px] mt-0.5 float-right ml-2 ${
                      isMe ? timeColorMe : timeColorOther
                    }`}
                  >
                    <span>{msg.time}</span>
                    {isMe && renderStatusCheck(msg.status)}
                  </div>

                  {/* Emoji Reactions Pill */}
                  {msg.reactions && msg.reactions.length > 0 && (
                    <div
                      className={`absolute -bottom-2.5 ${
                        isMe ? 'right-2' : 'left-2'
                      } px-1.5 py-0.5 rounded-full text-[11px] shadow-md border flex items-center space-x-1 ${
                        isDark
                          ? 'bg-[#202c33] border-[#374248] text-white'
                          : 'bg-white border-slate-200 text-slate-800'
                      }`}
                    >
                      {msg.reactions.map((r, idx) => (
                        <span key={idx} className="flex items-center space-x-0.5">
                          <span>{r.emoji}</span>
                          {r.count && r.count > 1 && (
                            <span className="text-[10px] text-slate-400">{r.count}</span>
                          )}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* WhatsApp Bottom Input Bar */}
      {state.chat.showBottomBar && (
        <div
          className={`p-2 flex items-center space-x-2 z-10 ${
            isDark ? 'bg-[#1f2c34]' : 'bg-[#f0f2f5]'
          }`}
        >
          <div
            className={`flex-1 flex items-center px-3 py-2 rounded-3xl space-x-2 shadow-xs ${
              isDark ? 'bg-[#2a3942] text-[#8696a0]' : 'bg-white text-[#54656f]'
            }`}
          >
            <Smile className="w-5 h-5" />
            <input
              type="text"
              readOnly
              placeholder={state.chat.inputPlaceholder || 'Mensaje'}
              className="flex-1 bg-transparent text-[14px] outline-none text-inherit placeholder:text-inherit"
            />
            <Paperclip className="w-5 h-5 rotate-45" />
            <Camera className="w-5 h-5" />
          </div>

          <button
            type="button"
            className="w-10 h-10 rounded-full bg-[#00a884] text-white flex items-center justify-center shadow-md shrink-0"
          >
            <Mic className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};
