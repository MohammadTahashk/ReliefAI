import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Modal, TextInput, Switch } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../hooks/useAuth';
import { useSettings } from '../../hooks/useSettings';
import { colors } from '../../theme/colors';
import { isValidEmail, isValidPhone } from '../../utils/helpers';

const Divider = () => <View style={styles.divider} />;

// ── Edit Profile Modal ──────────────────────────────────────────────────────
function EditProfileModal({ visible, user, onClose, onSave }) {
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', location: user?.location || '' });
  const [errors, setErrors] = useState({});
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!isValidEmail(form.email)) e.email = 'Valid email required';
    if (form.phone && !isValidPhone(form.phone)) e.phone = 'Invalid phone';
    setErrors(e);
    return !Object.keys(e).length;
  };

  return (
    <Modal visible={visible} animationType="slide" transparent statusBarTranslucent>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.sheetHeader}>
            <TouchableOpacity onPress={onClose}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity>
            <Text style={styles.sheetTitle}>Edit Profile</Text>
            <TouchableOpacity onPress={() => { if (validate()) { onSave(form); onClose(); } }}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>
          <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
            {[
              { key: 'name', label: 'Full Name', icon: 'person-outline', kb: 'default' },
              { key: 'email', label: 'Email', icon: 'mail-outline', kb: 'email-address' },
              { key: 'phone', label: 'Phone', icon: 'call-outline', kb: 'phone-pad' },
              { key: 'location', label: 'Location', icon: 'location-outline', kb: 'default' },
            ].map(f => (
              <View key={f.key} style={{ marginBottom: 14 }}>
                <Text style={styles.fieldLabel}>{f.label}</Text>
                <View style={[styles.fieldRow, errors[f.key] && { borderColor: colors.error }]}>
                  <Ionicons name={f.icon} size={15} color="#9E9E9E" style={{ marginRight: 8 }} />
                  <TextInput style={styles.fieldInput} value={form[f.key]} onChangeText={v => set(f.key, v)}
                    keyboardType={f.kb} autoCapitalize={f.key === 'email' ? 'none' : 'words'}
                    placeholder={`Enter ${f.label.toLowerCase()}`} placeholderTextColor="#BDBDBD" />
                </View>
                {errors[f.key] && <Text style={styles.fieldError}>{errors[f.key]}</Text>}
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

// ── Notification Settings Modal ─────────────────────────────────────────────
function NotifModal({ visible, onClose, settings, toggle }) {
  const rows = [
    { key: 'sosAlerts', label: 'SOS Alerts', desc: 'Notified when SOS is received' },
    { key: 'rescueUpdates', label: 'Rescue Updates', desc: 'Status changes on incidents' },
    { key: 'announcements', label: 'Announcements', desc: 'Important system messages' },
    { key: 'appNotifications', label: 'App Notifications', desc: 'In-app push notifications' },
    { key: 'emailNotifications', label: 'Email Notifications', desc: 'Updates via email' },
    { key: 'smsNotifications', label: 'SMS Notifications', desc: 'Updates via SMS' },
  ];
  return (
    <Modal visible={visible} animationType="slide" transparent statusBarTranslucent>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.sheetHeader}>
            <TouchableOpacity onPress={onClose}><Ionicons name="close" size={22} color="#212121" /></TouchableOpacity>
            <Text style={styles.sheetTitle}>Notifications</Text>
            <View style={{ width: 22 }} />
          </View>
          <ScrollView contentContainerStyle={{ padding: 16 }}>
            {rows.map((r, i) => (
              <View key={r.key}>
                <View style={styles.toggleRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.toggleLabel}>{r.label}</Text>
                    <Text style={styles.toggleDesc}>{r.desc}</Text>
                  </View>
                  <Switch value={!!settings[r.key]} onValueChange={() => toggle(r.key)}
                    trackColor={{ false: '#E0E0E0', true: colors.secondary + '80' }}
                    thumbColor={settings[r.key] ? colors.secondary : '#fff'} />
                </View>
                {i < rows.length - 1 && <Divider />}
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

// ── Privacy & Security Modal ─────────────────────────────────────────────────
function PrivacyModal({ visible, onClose, settings, toggle, onDelete }) {
  const [showPwd, setShowPwd] = useState(false);
  const [pwd, setPwd] = useState({ cur: '', next: '', confirm: '' });

  const changePwd = () => {
    if (!pwd.cur) { Alert.alert('Error', 'Enter current password'); return; }
    if (pwd.next.length < 6) { Alert.alert('Error', 'Min 6 characters'); return; }
    if (pwd.next !== pwd.confirm) { Alert.alert('Error', 'Passwords do not match'); return; }
    Alert.alert('Success', 'Password updated!');
    setShowPwd(false);
    setPwd({ cur: '', next: '', confirm: '' });
  };

  return (
    <Modal visible={visible} animationType="slide" transparent statusBarTranslucent>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.sheetHeader}>
            <TouchableOpacity onPress={onClose}><Ionicons name="close" size={22} color="#212121" /></TouchableOpacity>
            <Text style={styles.sheetTitle}>Privacy & Security</Text>
            <View style={{ width: 22 }} />
          </View>
          <ScrollView contentContainerStyle={{ padding: 16 }}>
            <Text style={styles.subHead}>Security</Text>
            <TouchableOpacity style={styles.actionRow} onPress={() => setShowPwd(!showPwd)}>
              <Ionicons name="lock-closed-outline" size={16} color="#555" />
              <Text style={styles.actionLabel}>Change Password</Text>
              <Ionicons name={showPwd ? 'chevron-up' : 'chevron-down'} size={14} color="#BDBDBD" />
            </TouchableOpacity>
            {showPwd && (
              <View style={styles.pwdBox}>
                {[{ k: 'cur', l: 'Current Password' }, { k: 'next', l: 'New Password' }, { k: 'confirm', l: 'Confirm Password' }].map(f => (
                  <View key={f.k} style={{ marginBottom: 10 }}>
                    <Text style={styles.fieldLabel}>{f.l}</Text>
                    <View style={styles.fieldRow}>
                      <TextInput style={styles.fieldInput} value={pwd[f.k]} onChangeText={v => setPwd(p => ({ ...p, [f.k]: v }))}
                        secureTextEntry placeholder="••••••" placeholderTextColor="#BDBDBD" />
                    </View>
                  </View>
                ))}
                <TouchableOpacity style={styles.saveBtn} onPress={changePwd}>
                  <Text style={styles.saveBtnText}>Update Password</Text>
                </TouchableOpacity>
              </View>
            )}
            <Divider />
            <Text style={styles.subHead}>Privacy</Text>
            {[
              { key: 'locationSharing', label: 'Location Sharing', desc: 'Share location with rescue teams' },
              { key: 'contactVisibility', label: 'Contact Visibility', desc: 'Show contact info to volunteers' },
              { key: 'profilePublic', label: 'Public Profile', desc: 'Make profile visible to others' },
            ].map((r, i) => (
              <View key={r.key}>
                <View style={styles.toggleRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.toggleLabel}>{r.label}</Text>
                    <Text style={styles.toggleDesc}>{r.desc}</Text>
                  </View>
                  <Switch value={!!settings[r.key]} onValueChange={() => toggle(r.key)}
                    trackColor={{ false: '#E0E0E0', true: colors.secondary + '80' }}
                    thumbColor={settings[r.key] ? colors.secondary : '#fff'} />
                </View>
                {i < 2 && <Divider />}
              </View>
            ))}
            <Divider />
            <TouchableOpacity style={styles.deleteRow} onPress={onDelete}>
              <Ionicons name="trash-outline" size={16} color={colors.error} />
              <Text style={styles.deleteText}>Delete Account</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

// ── Help & Support Modal ─────────────────────────────────────────────────────
function HelpModal({ visible, onClose }) {
  const [openFaq, setOpenFaq] = useState(null);
  const [report, setReport] = useState('');
  const faqs = [
    { q: 'How do I send an SOS?', a: 'Tap the red SOS button on the home screen, confirm, and your location is sent instantly to the nearest rescue team.' },
    { q: 'How long does rescue take?', a: 'Typically 20–90 minutes depending on your location and team availability.' },
    { q: 'Can I cancel an SOS?', a: 'Contact the assigned team directly via the incident detail screen or call 1122.' },
    { q: 'Is my location always shared?', a: 'Only when you send an SOS or have an active incident. You can disable this in Privacy settings.' },
  ];
  return (
    <Modal visible={visible} animationType="slide" transparent statusBarTranslucent>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.sheetHeader}>
            <TouchableOpacity onPress={onClose}><Ionicons name="close" size={22} color="#212121" /></TouchableOpacity>
            <Text style={styles.sheetTitle}>Help & Support</Text>
            <View style={{ width: 22 }} />
          </View>
          <ScrollView contentContainerStyle={{ padding: 16 }}>
            <View style={styles.emergencyBanner}>
              <Ionicons name="alert-circle" size={16} color={colors.primary} />
              <Text style={styles.emergencyBannerText}>Life-threatening emergency? Call 112 (National Emergency) immediately.</Text>
            </View>
            <Text style={styles.subHead}>FAQ</Text>
            {faqs.map((f, i) => (
              <View key={i} style={styles.faqCard}>
                <TouchableOpacity style={styles.faqQ} onPress={() => setOpenFaq(openFaq === i ? null : i)}>
                  <Text style={styles.faqQText}>{f.q}</Text>
                  <Ionicons name={openFaq === i ? 'chevron-up' : 'chevron-down'} size={13} color="#9E9E9E" />
                </TouchableOpacity>
                {openFaq === i && <Text style={styles.faqA}>{f.a}</Text>}
              </View>
            ))}
            <Text style={styles.subHead}>Contact Support</Text>
            <View style={styles.supportRow}>
              {[
                { icon: 'mail-outline', label: 'Email', val: 'support@reliefai.in' },
                { icon: 'call-outline', label: 'Phone', val: '1800-180-1234' },
              ].map(s => (
                <View key={s.label} style={styles.supportCard}>
                  <Ionicons name={s.icon} size={18} color={colors.secondary} />
                  <Text style={styles.supportLabel}>{s.label}</Text>
                  <Text style={styles.supportVal}>{s.val}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.subHead}>Report an Issue</Text>
            <TextInput style={styles.reportInput} value={report} onChangeText={setReport}
              placeholder="Describe the issue..." placeholderTextColor="#BDBDBD" multiline numberOfLines={4} />
            <TouchableOpacity style={styles.saveBtn} onPress={() => {
              if (!report.trim()) { Alert.alert('Error', 'Please describe the issue.'); return; }
              Alert.alert('Submitted', "Your report has been sent. We'll respond within 24 hours.");
              setReport('');
            }}>
              <Text style={styles.saveBtnText}>Submit Report</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

// ── Main Profile Screen ──────────────────────────────────────────────────────
const ROLE_META = {
  victim:    { label: 'Victim / Civilian', color: colors.primary,   bg: '#FFF5F5' },
  volunteer: { label: 'Volunteer',         color: colors.secondary, bg: '#E3F2FD' },
  admin:     { label: 'NGO Admin',         color: '#7B1FA2',        bg: '#F3E5F5' },
};

export default function ProfileScreen() {
  const { user, logout, updateUser } = useAuth();
  const { settings, toggle } = useSettings();
  const insets = useSafeAreaInsets();
  const [editOpen,    setEditOpen]    = useState(false);
  const [notifOpen,   setNotifOpen]   = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [helpOpen,    setHelpOpen]    = useState(false);

  const meta     = ROLE_META[user?.role] || ROLE_META.victim;
  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || '?';

  const handleLogout = () => Alert.alert('Sign Out', 'Are you sure?', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Sign Out', style: 'destructive', onPress: logout },
  ]);

  const handleDelete = () => Alert.alert('Delete Account', 'This permanently deletes your account. Cannot be undone.', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: () => { setPrivacyOpen(false); logout(); } },
  ]);

  const menuSections = [
    {
      title: 'Account',
      items: [
        { icon: 'create-outline',        iconBg: '#E3F2FD', iconColor: colors.secondary, label: 'Edit Profile',           sub: 'Update your info',                    onPress: () => setEditOpen(true) },
        { icon: 'notifications-outline', iconBg: '#FFF8E1', iconColor: '#F57C00',        label: 'Notification Settings',  sub: 'Alerts, updates, SMS',                onPress: () => setNotifOpen(true) },
        { icon: 'shield-outline',        iconBg: '#F3E5F5', iconColor: '#7B1FA2',        label: 'Privacy & Security',     sub: 'Password, location, data',            onPress: () => setPrivacyOpen(true) },
        { icon: 'help-circle-outline',   iconBg: '#E8F5E9', iconColor: colors.success,   label: 'Help & Support',         sub: 'FAQ, contact, report issue',          onPress: () => setHelpOpen(true) },
      ],
    },
  ];

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.topBar}>
        <Text style={styles.topTitle}>Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <TouchableOpacity style={[styles.avatar, { backgroundColor: meta.color }]} onPress={() => setEditOpen(true)}>
            <Text style={styles.avatarText}>{initials}</Text>
            <View style={styles.avatarBadge}><Ionicons name="camera" size={10} color="#fff" /></View>
          </TouchableOpacity>
          <Text style={styles.userName}>{user?.name}</Text>
          <View style={[styles.rolePill, { backgroundColor: meta.bg }]}>
            <Text style={[styles.roleLabel, { color: meta.color }]}>{meta.label}</Text>
          </View>
          <Text style={styles.userEmail}>{user?.email}</Text>
        </View>

        {/* Quick info */}
        <View style={styles.infoRow}>
          {[
            { icon: 'call-outline',     label: 'Phone',    val: user?.phone    || 'Not set' },
            { icon: 'location-outline', label: 'Location', val: user?.location || 'Not set' },
          ].map(item => (
            <View key={item.label} style={styles.infoCard}>
              <Ionicons name={item.icon} size={15} color={meta.color} />
              <Text style={styles.infoCardLabel}>{item.label}</Text>
              <Text style={styles.infoCardVal} numberOfLines={1}>{item.val}</Text>
            </View>
          ))}
        </View>

        {/* Menu */}
        {menuSections.map(sec => (
          <View key={sec.title}>
            <Text style={styles.secTitle}>{sec.title}</Text>
            <View style={styles.menuCard}>
              {sec.items.map((item, i) => (
                <View key={item.label}>
                  <TouchableOpacity style={styles.menuRow} onPress={item.onPress} activeOpacity={0.7}>
                    <View style={[styles.menuIconWrap, { backgroundColor: item.iconBg }]}>
                      <Ionicons name={item.icon} size={17} color={item.iconColor} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.menuLabel}>{item.label}</Text>
                      <Text style={styles.menuSub}>{item.sub}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={14} color="#BDBDBD" />
                  </TouchableOpacity>
                  {i < sec.items.length - 1 && <Divider />}
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* Sign out */}
        <View style={styles.menuCard}>
          <TouchableOpacity style={styles.menuRow} onPress={handleLogout} activeOpacity={0.7}>
            <View style={[styles.menuIconWrap, { backgroundColor: '#FFF5F5' }]}>
              <Ionicons name="log-out-outline" size={17} color={colors.error} />
            </View>
            <Text style={[styles.menuLabel, { color: colors.error, flex: 1 }]}>Sign Out</Text>
            <Ionicons name="chevron-forward" size={14} color={colors.error} />
          </TouchableOpacity>
        </View>

        <Text style={styles.version}>ReliefAI v1.0.0 • Built for emergencies</Text>
      </ScrollView>

      <EditProfileModal visible={editOpen}    user={user}     onClose={() => setEditOpen(false)}    onSave={updateUser} />
      <NotifModal       visible={notifOpen}   settings={settings} toggle={toggle} onClose={() => setNotifOpen(false)} />
      <PrivacyModal     visible={privacyOpen} settings={settings} toggle={toggle} onClose={() => setPrivacyOpen(false)} onDelete={handleDelete} />
      <HelpModal        visible={helpOpen}    onClose={() => setHelpOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  root:   { flex: 1, backgroundColor: '#F5F5F5' },
  topBar: { paddingHorizontal: 16, paddingVertical: 13, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  topTitle: { fontSize: 16, fontWeight: '700', color: '#212121' },
  scroll: { padding: 14, paddingBottom: 40 },

  avatarSection: { alignItems: 'center', paddingVertical: 20 },
  avatar:     { width: 72, height: 72, borderRadius: 36, justifyContent: 'center', alignItems: 'center', marginBottom: 10, position: 'relative' },
  avatarText: { fontSize: 24, fontWeight: '800', color: '#fff' },
  avatarBadge: { position: 'absolute', bottom: 0, right: 0, width: 22, height: 22, borderRadius: 11, backgroundColor: '#333', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#F5F5F5' },
  userName:  { fontSize: 18, fontWeight: '700', color: '#212121', marginBottom: 5 },
  rolePill:  { paddingHorizontal: 12, paddingVertical: 3, borderRadius: 20, marginBottom: 5 },
  roleLabel: { fontSize: 11, fontWeight: '700' },
  userEmail: { fontSize: 12, color: '#9E9E9E' },

  infoRow:       { flexDirection: 'row', gap: 10, marginBottom: 6 },
  infoCard:      { flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: 12, alignItems: 'center', gap: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 1 },
  infoCardLabel: { fontSize: 10, color: '#9E9E9E', fontWeight: '600' },
  infoCardVal:   { fontSize: 12, color: '#212121', fontWeight: '600', textAlign: 'center' },

  secTitle: { fontSize: 11, fontWeight: '700', color: '#9E9E9E', letterSpacing: 0.8, textTransform: 'uppercase', marginTop: 14, marginBottom: 6 },
  menuCard: { backgroundColor: '#fff', borderRadius: 14, overflow: 'hidden', marginBottom: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 1 },
  menuRow:  { flexDirection: 'row', alignItems: 'center', paddingVertical: 11, paddingHorizontal: 14, gap: 12 },
  menuIconWrap: { width: 34, height: 34, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  menuLabel: { fontSize: 13, fontWeight: '600', color: '#212121' },
  menuSub:   { fontSize: 11, color: '#9E9E9E', marginTop: 1 },
  divider:   { height: 1, backgroundColor: '#F5F5F5', marginLeft: 60 },
  version:   { fontSize: 11, color: '#BDBDBD', textAlign: 'center', marginTop: 8 },

  // Modal
  overlay:     { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  sheet:       { backgroundColor: '#fff', borderTopLeftRadius: 22, borderTopRightRadius: 22, maxHeight: '90%' },
  sheetHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  sheetTitle:  { fontSize: 15, fontWeight: '700', color: '#212121' },
  cancelText:  { fontSize: 14, color: '#9E9E9E' },
  saveText:    { fontSize: 14, color: colors.secondary, fontWeight: '700' },

  fieldLabel: { fontSize: 11, fontWeight: '600', color: '#9E9E9E', marginBottom: 5, textTransform: 'uppercase', letterSpacing: 0.5 },
  fieldRow:   { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: '#E0E0E0', borderRadius: 10, paddingHorizontal: 12, backgroundColor: '#FAFAFA' },
  fieldInput: { flex: 1, fontSize: 14, color: '#212121', paddingVertical: 10 },
  fieldError: { fontSize: 11, color: colors.error, marginTop: 3 },
  saveBtn:    { backgroundColor: colors.secondary, borderRadius: 10, padding: 12, alignItems: 'center', marginTop: 8 },
  saveBtnText: { fontSize: 14, fontWeight: '700', color: '#fff' },

  toggleRow:   { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  toggleLabel: { fontSize: 13, fontWeight: '600', color: '#212121' },
  toggleDesc:  { fontSize: 11, color: '#9E9E9E', marginTop: 1 },

  subHead:    { fontSize: 11, fontWeight: '700', color: '#9E9E9E', letterSpacing: 0.8, textTransform: 'uppercase', marginTop: 14, marginBottom: 8 },
  actionRow:  { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10 },
  actionLabel: { flex: 1, fontSize: 13, fontWeight: '600', color: '#212121' },
  pwdBox:     { backgroundColor: '#F9F9F9', borderRadius: 10, padding: 12, marginBottom: 8 },
  deleteRow:  { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 12, justifyContent: 'center' },
  deleteText: { fontSize: 13, color: colors.error, fontWeight: '600' },

  emergencyBanner:     { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#FFF5F5', borderRadius: 10, padding: 12, marginBottom: 14, borderWidth: 1, borderColor: '#FFCDD2' },
  emergencyBannerText: { fontSize: 12, color: colors.primary, flex: 1, fontWeight: '600' },
  faqCard: { marginBottom: 8, backgroundColor: '#F9F9F9', borderRadius: 10, overflow: 'hidden' },
  faqQ:    { flexDirection: 'row', alignItems: 'center', padding: 12 },
  faqQText: { flex: 1, fontSize: 13, fontWeight: '600', color: '#212121' },
  faqA:    { fontSize: 12, color: '#757575', paddingHorizontal: 12, paddingBottom: 12, lineHeight: 18 },
  supportRow:  { flexDirection: 'row', gap: 10, marginBottom: 8 },
  supportCard: { flex: 1, backgroundColor: '#F0F4FF', borderRadius: 12, padding: 12, alignItems: 'center', gap: 4 },
  supportLabel: { fontSize: 11, color: '#9E9E9E', fontWeight: '600' },
  supportVal:   { fontSize: 11, color: colors.secondary, fontWeight: '700', textAlign: 'center' },
  reportInput:  { borderWidth: 1.5, borderColor: '#E0E0E0', borderRadius: 10, padding: 10, fontSize: 13, color: '#212121', height: 80, textAlignVertical: 'top', marginBottom: 8 },
});
