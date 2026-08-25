/* @ds-bundle: {"format":4,"namespace":"ARKAVENADesignSystem_fbc301","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconTile","sourcePath":"components/core/IconTile.jsx"},{"name":"Label","sourcePath":"components/core/Label.jsx"},{"name":"SectionHeading","sourcePath":"components/core/SectionHeading.jsx"},{"name":"DataTable","sourcePath":"components/data/DataTable.jsx"},{"name":"ProgressMeter","sourcePath":"components/data/ProgressMeter.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Field","sourcePath":"components/forms/Field.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"SectionIntro","sourcePath":"components/layout/SectionIntro.jsx"},{"name":"SectionShell","sourcePath":"components/layout/SectionShell.jsx"},{"name":"ImageSlot","sourcePath":"components/media/ImageSlot.jsx"},{"name":"Footer","sourcePath":"components/navigation/Footer.jsx"},{"name":"Header","sourcePath":"components/navigation/Header.jsx"},{"name":"MobileNav","sourcePath":"components/navigation/MobileNav.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"Dialog","sourcePath":"components/overlay/Dialog.jsx"},{"name":"Callout","sourcePath":"components/status/Callout.jsx"},{"name":"StatusTag","sourcePath":"components/status/StatusTag.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"},{"name":"FeatureItem","sourcePath":"components/surfaces/FeatureItem.jsx"},{"name":"ProcessStep","sourcePath":"components/surfaces/ProcessStep.jsx"},{"name":"RuledGrid","sourcePath":"components/surfaces/RuledGrid.jsx"},{"name":"StatBlock","sourcePath":"components/surfaces/StatBlock.jsx"}],"sourceHashes":{"components/core/Button.jsx":"1625ade167bd","components/core/Icon.jsx":"60c352d0907a","components/core/IconTile.jsx":"8e6433513693","components/core/Label.jsx":"d07c94e5a37c","components/core/SectionHeading.jsx":"e06ec24cbbeb","components/data/DataTable.jsx":"22850c81b8ad","components/data/ProgressMeter.jsx":"05ce3d946146","components/forms/Checkbox.jsx":"d685ee1343f7","components/forms/Field.jsx":"c75d85a2ada0","components/forms/Input.jsx":"984979b0c568","components/forms/Select.jsx":"f8659bbb3345","components/layout/SectionIntro.jsx":"cf8d5b34bcf4","components/layout/SectionShell.jsx":"1fc561a2783e","components/media/ImageSlot.jsx":"7c049bd11418","components/navigation/Footer.jsx":"8fda17b6796e","components/navigation/Header.jsx":"168b08cf6806","components/navigation/MobileNav.jsx":"ef593049dc91","components/navigation/Tabs.jsx":"bb0d9209ad93","components/overlay/Dialog.jsx":"fbf906704e73","components/status/Callout.jsx":"a7c28c4feba3","components/status/StatusTag.jsx":"c17e5bb6b178","components/surfaces/Card.jsx":"2431a3ba09a7","components/surfaces/FeatureItem.jsx":"d2fb3ee64a19","components/surfaces/ProcessStep.jsx":"102689982fe0","components/surfaces/RuledGrid.jsx":"dd8e7fc820cb","components/surfaces/StatBlock.jsx":"d5e8c2149741","ui_kits/projectview/Shell.jsx":"225f1523f95f","ui_kits/projectview/Views.jsx":"73da63c52388","ui_kits/website/Hero.jsx":"f11c64a91327","ui_kits/website/HomeSections.jsx":"be0160733db2","ui_kits/website/Sections.jsx":"2b0f6a25acc8"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ARKAVENADesignSystem_fbc301 = window.ARKAVENADesignSystem_fbc301 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const base = {
  fontFamily: 'var(--font-display)',
  fontWeight: 'var(--weight-medium)',
  letterSpacing: 'var(--tracking-snug)',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid transparent',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 'var(--space-3)',
  cursor: 'pointer',
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  lineHeight: 1.2,
  transition: 'var(--transition-control)'
};
const sizes = {
  sm: {
    fontSize: 'var(--text-sm)',
    padding: '9px 15px',
    minHeight: 38
  },
  md: {
    fontSize: 'var(--text-base)',
    padding: '13px 22px',
    minHeight: 46
  },
  lg: {
    fontSize: 'var(--text-lg)',
    padding: '16px 30px',
    minHeight: 54
  }
};
function look(variant, h, a) {
  switch (variant) {
    case 'secondary':
      return {
        background: a ? 'var(--btn-secondary-bg-active)' : h ? 'var(--btn-secondary-bg-hover)' : 'var(--btn-secondary-bg)',
        borderColor: h ? 'var(--btn-secondary-border-hover)' : 'var(--btn-secondary-border)',
        color: 'var(--btn-secondary-fg)'
      };
    case 'inverse':
      return {
        background: a ? 'var(--btn-inverse-bg-active)' : h ? 'var(--btn-inverse-bg-hover)' : 'var(--btn-inverse-bg)',
        borderColor: h ? 'var(--btn-inverse-border-hover)' : 'var(--btn-inverse-border)',
        color: 'var(--btn-inverse-fg)'
      };
    case 'tertiary':
      return {
        background: 'transparent',
        color: h ? 'var(--btn-tertiary-fg-hover)' : 'var(--btn-tertiary-fg)',
        paddingInline: 0,
        minHeight: 0,
        borderBottom: '1px solid ' + (h ? 'currentColor' : 'transparent'),
        borderRadius: 0
      };
    default:
      return {
        background: a ? 'var(--btn-primary-bg-active)' : h ? 'var(--btn-primary-bg-hover)' : 'var(--btn-primary-bg)',
        color: a ? 'var(--btn-primary-fg-active)' : 'var(--btn-primary-fg)'
      };
  }
}
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  iconLeft,
  iconRight,
  href,
  onClick,
  style,
  children,
  ...rest
}) {
  const [h, setH] = React.useState(false),
    [a, setA] = React.useState(false);
  const Tag = href ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    onClick: disabled ? undefined : onClick,
    disabled: Tag === 'button' ? disabled : undefined,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => {
      setH(false);
      setA(false);
    },
    onMouseDown: () => setA(true),
    onMouseUp: () => setA(false),
    onFocus: () => setH(true),
    onBlur: () => setH(false),
    style: {
      ...base,
      ...sizes[size],
      ...look(variant, h, a),
      width: fullWidth ? '100%' : undefined,
      opacity: disabled ? 'var(--state-disabled-opacity)' : 1,
      pointerEvents: disabled ? 'none' : undefined,
      ...style
    }
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Lucide, loaded once from CDN. 1.5px stroke, currentColor, never filled. */
let loading = null;
function ensureLucide() {
  if (window.lucide) return Promise.resolve();
  if (!loading) loading = new Promise(res => {
    const s = document.createElement('script');
    s.src = 'https://unpkg.com/lucide@latest/dist/umd/lucide.min.js';
    s.onload = res;
    s.onerror = res;
    document.head.appendChild(s);
  });
  return loading;
}
function Icon({
  name,
  size = 20,
  strokeWidth = 1.5,
  style,
  ...rest
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    let dead = false;
    ensureLucide().then(() => {
      if (dead || !ref.current || !window.lucide) return;
      const node = window.lucide.icons?.[toPascal(name)];
      ref.current.innerHTML = '';
      const el = document.createElement('i');
      el.setAttribute('data-lucide', name);
      ref.current.appendChild(el);
      window.lucide.createIcons({
        attrs: {
          width: size,
          height: size,
          'stroke-width': strokeWidth
        },
        nameAttr: 'data-lucide'
      });
      void node;
    });
    return () => {
      dead = true;
    };
  }, [name, size, strokeWidth]);
  return /*#__PURE__*/React.createElement("span", _extends({
    ref: ref,
    "aria-hidden": "true",
    style: {
      display: 'inline-flex',
      width: size,
      height: size,
      flex: 'none',
      ...style
    }
  }, rest));
}
function toPascal(n) {
  return String(n).split('-').map(p => p[0].toUpperCase() + p.slice(1)).join('');
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/IconTile.jsx
try { (() => {
const tones = {
  quiet: {
    background: 'transparent',
    color: 'var(--text-secondary)',
    borderColor: 'var(--border)'
  },
  accent: {
    background: 'var(--accent-soft)',
    color: 'var(--accent-deep)',
    borderColor: 'var(--gold-200)'
  },
  solid: {
    background: 'var(--primary)',
    color: 'var(--bone-050)',
    borderColor: 'var(--primary)'
  },
  inverse: {
    background: 'transparent',
    color: 'var(--text-inverse-secondary)',
    borderColor: 'var(--border-inverse)'
  }
};
function IconTile({
  name,
  size = 38,
  tone = 'quiet',
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: size,
      height: size,
      borderRadius: 'var(--radius-xs)',
      border: '1px solid',
      display: 'grid',
      placeItems: 'center',
      flex: 'none',
      ...tones[tone],
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: name,
    size: Math.round(size * 0.48)
  }));
}
Object.assign(__ds_scope, { IconTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconTile.jsx", error: String((e && e.message) || e) }); }

// components/core/Label.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Label({
  tone = 'accent',
  as = 'span',
  children,
  style,
  ...rest
}) {
  const tones = {
    accent: 'var(--text-accent)',
    muted: 'var(--text-muted)',
    inverse: 'var(--gold-400)',
    primary: 'var(--text-primary)'
  };
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-3xs)',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: tones[tone],
      display: 'block',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Label });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Label.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionHeading.jsx
try { (() => {
function SectionHeading({
  label,
  title,
  children,
  align = 'left',
  rule = true,
  level = 2,
  style
}) {
  const H = 'h' + level;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: align,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement(__ds_scope.Label, {
    style: {
      marginBottom: 'var(--space-4)'
    }
  }, label), rule && label && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 1,
      background: 'var(--gold-500)',
      margin: align === 'center' ? '0 auto var(--space-6)' : '0 0 var(--space-6)'
    }
  }), /*#__PURE__*/React.createElement(H, {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-bold)',
      fontSize: 'var(--text-3xl)',
      lineHeight: 'var(--leading-tight)',
      letterSpacing: 'var(--tracking-tight)',
      color: 'var(--text-primary)',
      maxWidth: '22ch',
      marginInline: align === 'center' ? 'auto' : undefined
    }
  }, title), children && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-6)',
      color: 'var(--text-secondary)',
      fontSize: 'var(--text-base)',
      lineHeight: 'var(--leading-relaxed)',
      maxWidth: '58ch',
      marginInline: align === 'center' ? 'auto' : undefined,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)'
    }
  }, children));
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/data/DataTable.jsx
try { (() => {
function DataTable({
  columns = [],
  rows = [],
  tone = 'default',
  style
}) {
  const inv = tone === 'inverse';
  const line = inv ? 'var(--border-inverse)' : 'var(--border-subtle)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid ' + line,
      background: inv ? 'var(--navy-850)' : 'var(--surface-card)',
      overflow: 'hidden',
      ...style
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontFamily: 'var(--font-body)'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map(c => /*#__PURE__*/React.createElement("th", {
    key: c.key,
    style: {
      textAlign: c.align || 'left',
      padding: '12px var(--space-6)',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-3xs)',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: inv ? 'var(--text-on-inverse-secondary)' : 'var(--text-muted)',
      background: inv ? 'rgb(255 255 255 / 0.03)' : 'var(--surface-sunken)',
      borderBottom: '1px solid ' + line,
      whiteSpace: 'nowrap'
    }
  }, c.label)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((r, i) => /*#__PURE__*/React.createElement("tr", {
    key: i
  }, columns.map(c => /*#__PURE__*/React.createElement("td", {
    key: c.key,
    style: {
      textAlign: c.align || 'left',
      padding: '14px var(--space-6)',
      fontSize: 'var(--text-sm)',
      lineHeight: 1.5,
      color: c.mono ? inv ? 'var(--text-on-inverse)' : 'var(--text-primary)' : inv ? 'var(--text-on-inverse-secondary)' : 'var(--text-secondary)',
      fontFamily: c.mono ? 'var(--font-mono)' : undefined,
      letterSpacing: c.mono ? '0.02em' : undefined,
      borderBottom: i === rows.length - 1 ? 'none' : '1px solid ' + line
    }
  }, r[c.key])))))));
}
Object.assign(__ds_scope, { DataTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/DataTable.jsx", error: String((e && e.message) || e) }); }

// components/data/ProgressMeter.jsx
try { (() => {
function ProgressMeter({
  value = 0,
  plan,
  label,
  tone = 'default',
  style
}) {
  const inv = tone === 'inverse';
  const behind = plan != null && value < plan - 1;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      marginBottom: 'var(--space-3)'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-3xs)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: inv ? 'var(--text-on-inverse-secondary)' : 'var(--text-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--weight-medium)',
      color: behind ? 'var(--signal-risk)' : inv ? 'var(--gold-400)' : 'var(--gold-700)'
    }
  }, value, "%", plan != null && /*#__PURE__*/React.createElement("span", {
    style: {
      color: inv ? 'var(--text-on-inverse-secondary)' : 'var(--text-muted)'
    }
  }, " / rencana ", plan, "%"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 6,
      background: inv ? 'rgb(255 255 255 / 0.08)' : 'var(--surface-sunken)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: '0 auto 0 0',
      width: Math.max(0, Math.min(100, value)) + '%',
      background: behind ? 'var(--signal-risk)' : 'var(--gold-500)',
      transition: 'width var(--dur-slow) var(--ease-standard)'
    }
  }), plan != null && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -3,
      bottom: -3,
      left: Math.max(0, Math.min(100, plan)) + '%',
      width: 1,
      background: inv ? 'var(--bone-050)' : 'var(--navy-800)'
    }
  })));
}
Object.assign(__ds_scope, { ProgressMeter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ProgressMeter.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  checked = false,
  onChange,
  label,
  tone = 'default',
  disabled = false,
  style
}) {
  const inv = tone === 'inverse';
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'flex-start',
      gap: 'var(--space-4)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: checked,
    onChange: e => onChange && onChange(e.target.checked),
    disabled: disabled,
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 19,
      height: 19,
      flex: 'none',
      marginTop: 2,
      borderRadius: 'var(--radius-xs)',
      border: '1px solid ' + (checked ? 'var(--gold-600)' : inv ? 'var(--border-inverse-strong)' : 'var(--border-default)'),
      background: checked ? 'var(--gold-500)' : inv ? 'rgb(255 255 255 / 0.04)' : 'var(--surface-card)',
      display: 'grid',
      placeItems: 'center',
      color: 'var(--navy-900)',
      transition: 'var(--transition-control)'
    }
  }, checked && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 13,
    strokeWidth: 2.4
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm)',
      lineHeight: 1.5,
      color: inv ? 'var(--text-on-inverse-secondary)' : 'var(--text-secondary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field.jsx
try { (() => {
function Field({
  label,
  hint,
  error,
  required = false,
  tone = 'default',
  children,
  style
}) {
  const inv = tone === 'inverse';
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-3xs)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: inv ? 'var(--text-on-inverse-secondary)' : 'var(--text-muted)',
      marginBottom: 'var(--space-3)'
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gold-600)'
    }
  }, " *")), children, (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginTop: 'var(--space-3)',
      fontSize: 'var(--text-xs)',
      lineHeight: 1.5,
      color: error ? 'var(--signal-risk)' : inv ? 'var(--text-on-inverse-secondary)' : 'var(--text-muted)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const shell = (inv, focus, err) => ({
  width: '100%',
  boxSizing: 'border-box',
  fontFamily: 'var(--font-body)',
  fontSize: 'var(--text-base)',
  lineHeight: 1.4,
  padding: '13px 14px',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid ' + (err ? 'var(--signal-risk)' : focus ? inv ? 'var(--gold-400)' : 'var(--navy-800)' : inv ? 'var(--border-inverse)' : 'var(--border-default)'),
  background: inv ? 'var(--navy-900)' : 'var(--surface-card)',
  color: inv ? 'var(--text-on-inverse)' : 'var(--text-primary)',
  outline: 'none',
  transition: 'var(--transition-control)'
});
function Input({
  tone = 'default',
  error = false,
  multiline = false,
  rows = 4,
  style,
  ...rest
}) {
  const [f, setF] = React.useState(false);
  const inv = tone === 'inverse';
  const Tag = multiline ? 'textarea' : 'input';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    rows: multiline ? rows : undefined,
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: {
      ...shell(inv, f, error),
      resize: multiline ? 'vertical' : undefined,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Select({
  options = [],
  tone = 'default',
  placeholder,
  style,
  ...rest
}) {
  const [f, setF] = React.useState(false);
  const inv = tone === 'inverse';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: {
      width: '100%',
      boxSizing: 'border-box',
      appearance: 'none',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-base)',
      padding: '13px 40px 13px 14px',
      borderRadius: 'var(--radius-sm)',
      border: '1px solid ' + (f ? inv ? 'var(--gold-400)' : 'var(--navy-800)' : inv ? 'var(--border-inverse)' : 'var(--border-default)'),
      background: inv ? 'var(--navy-900)' : 'var(--surface-card)',
      color: inv ? 'var(--text-on-inverse)' : 'var(--text-primary)',
      outline: 'none',
      transition: 'var(--transition-control)',
      ...style
    }
  }, rest), placeholder && /*#__PURE__*/React.createElement("option", {
    value: ""
  }, placeholder), options.map(o => {
    const v = typeof o === 'string' ? o : o.value,
      l = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 13,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none',
      color: inv ? 'var(--text-on-inverse-secondary)' : 'var(--text-muted)',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 17
  })));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/layout/SectionIntro.jsx
try { (() => {
function SectionIntro({
  eyebrow,
  title,
  lede,
  meta,
  align = 'left',
  rule = false,
  level = 2,
  size = 'h2',
  style
}) {
  const H = 'h' + level;
  const step = size === 'h1' ? 'var(--step-h1)' : size === 'h3' ? 'var(--step-h3)' : 'var(--step-h2)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: align,
      maxWidth: align === 'center' ? 'var(--container-text)' : undefined,
      marginInline: align === 'center' ? 'auto' : undefined,
      ...style
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-3xs)',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--text-accent)'
    }
  }, eyebrow), rule && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 1,
      background: 'var(--accent)',
      margin: align === 'center' ? 'var(--space-6) auto 0' : 'var(--space-6) 0 0'
    }
  }), /*#__PURE__*/React.createElement(H, {
    style: {
      marginTop: eyebrow || rule ? 'var(--space-7)' : 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: step,
      lineHeight: 'var(--leading-tight)',
      letterSpacing: 'var(--tracking-tight)',
      color: 'var(--text)',
      maxWidth: 'var(--measure-title)',
      marginInline: align === 'center' ? 'auto' : undefined
    }
  }, title), lede && /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--space-7)',
      fontSize: 'var(--step-lede)',
      lineHeight: 'var(--leading-normal)',
      color: 'var(--text-secondary)',
      maxWidth: 'var(--measure-lede)',
      marginInline: align === 'center' ? 'auto' : undefined
    }
  }, lede), meta && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--rhythm-stack)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)',
      fontSize: 'var(--text-base)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--text-secondary)',
      maxWidth: 'var(--measure-body)',
      marginInline: align === 'center' ? 'auto' : undefined
    }
  }, meta));
}
Object.assign(__ds_scope, { SectionIntro });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/SectionIntro.jsx", error: String((e && e.message) || e) }); }

// components/layout/SectionShell.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const RHYTHM = {
  open: 'var(--rhythm-section-open)',
  standard: 'var(--rhythm-section)',
  tight: 'var(--rhythm-section-tight)'
};
function SectionShell({
  ground = 'light',
  rhythm = 'standard',
  grid = false,
  seam = false,
  width = 'full',
  id,
  children,
  style,
  innerStyle,
  ...rest
}) {
  const inv = ground === 'dark' || ground === 'deep';
  const bg = ground === 'dark' ? 'var(--navy-900)' : ground === 'deep' ? 'var(--navy-950)' : ground === 'alt' ? 'var(--bone-200)' : 'var(--bone-100)';
  return /*#__PURE__*/React.createElement("section", _extends({
    id: id,
    "data-theme": inv ? 'inverse' : undefined,
    className: grid ? 'arka-grid' : undefined,
    style: {
      background: bg,
      borderTop: seam ? '1px solid var(--seam)' : undefined,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: width === 'text' ? 'var(--container-text)' : 'var(--container)',
      marginInline: 'auto',
      paddingInline: 'var(--gutter-page)',
      paddingBlock: RHYTHM[rhythm],
      ...innerStyle
    }
  }, children));
}
Object.assign(__ds_scope, { SectionShell });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/SectionShell.jsx", error: String((e && e.message) || e) }); }

// components/media/ImageSlot.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* A documented hole where a real ARKAVENA photograph will go.
   It is never a fake photograph: until a src arrives it renders a labelled
   architectural placeholder carrying the slot's name, ratio, and intent, so a
   composition can be judged — and later filled — without redesigning it. */
const RATIOS = {
  '21:9': '21 / 9',
  '16:9': '16 / 9',
  '3:2': '3 / 2',
  '4:3': '4 / 3',
  '1:1': '1 / 1',
  '4:5': '4 / 5',
  '3:4': '3 / 4',
  '2:3': '2 / 3'
};
function ImageSlot({
  name,
  src,
  alt = '',
  ratio = '3:2',
  ratioMobile,
  focal = '50% 50%',
  overlay = 'none',
  tone = 'dark',
  intent,
  chrome = 'full',
  children,
  style,
  ...rest
}) {
  const [mobile, setMobile] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia('(max-width:600px)');
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  const ar = RATIOS[mobile && ratioMobile || ratio] || ratio;
  const scrim = overlay === 'strong' ? 'var(--scrim-strong)' : overlay === 'soft' ? 'var(--scrim-soft)' : overlay === 'flat' ? 'rgb(14 22 38 / 0.52)' : null;
  const dark = tone === 'dark';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      aspectRatio: ar,
      overflow: 'hidden',
      background: dark ? 'var(--navy-850)' : 'var(--bone-200)',
      ...style
    }
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: focal
    }
  }) : /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      background: dark ? 'repeating-linear-gradient(112deg,#3a4454 0 34px,#323b49 34px 70px,#434e60 70px 102px)' : 'repeating-linear-gradient(112deg,#d8d2c6 0 34px,#cfc8bb 34px 70px,#e1dbd0 70px 102px)'
    }
  }), scrim && /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      background: scrim
    }
  }), !src && chrome !== 'none' && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      padding: 'var(--space-6)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-3xs)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: dark ? 'var(--gold-400)' : 'var(--gold-700)'
    }
  }, name), chrome === 'full' && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      letterSpacing: 'var(--tracking-meta)',
      color: dark ? 'rgb(255 255 255 / 0.5)' : 'var(--text-muted)',
      maxWidth: '34ch',
      lineHeight: 1.5
    }
  }, ar.replace(' / ', ':'), focal !== '50% 50%' ? ' \u00B7 focal ' + focal : '', intent ? ' \u00B7 ' + intent : '')), children && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: '100%'
    }
  }, children));
}
Object.assign(__ds_scope, { ImageSlot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/ImageSlot.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Footer.jsx
try { (() => {
function Footer({
  logoSrc,
  blurb,
  columns = [],
  newsletter = true,
  style
}) {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--navy-950)',
      borderTop: '1px solid var(--border-inverse)',
      backgroundImage: 'linear-gradient(to right,rgb(255 255 255 / 0.05) 1px,transparent 1px),linear-gradient(to bottom,rgb(255 255 255 / 0.05) 1px,transparent 1px)',
      backgroundSize: 'var(--grid-line) var(--grid-line)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      paddingInline: 'var(--gutter-page)',
      paddingBlock: 'var(--rhythm-section) var(--space-9)',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
      gap: 'var(--rhythm-block) var(--space-10)'
    }
  }, /*#__PURE__*/React.createElement("div", null, logoSrc ? /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "ARKAVENA",
    style: {
      height: 52,
      display: 'block'
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      letterSpacing: '0.22em',
      color: 'var(--text-on-inverse)'
    }
  }, "ARKAVENA"), blurb && /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--space-6)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--text-on-inverse-secondary)',
      maxWidth: '34ch'
    }
  }, blurb)), columns.map(col => /*#__PURE__*/React.createElement("div", {
    key: col.title
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--text-base)',
      color: 'var(--text-on-inverse)'
    }
  }, col.title), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 'var(--space-7) 0 0',
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)'
    }
  }, col.links.map(l => /*#__PURE__*/React.createElement("li", {
    key: l
  }, /*#__PURE__*/React.createElement(FooterLink, null, l)))))), newsletter && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--text-base)',
      color: 'var(--text-on-inverse)'
    }
  }, "Newsletter"), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--space-7)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--text-on-inverse-secondary)'
    }
  }, "Dapatkan panduan tentang pengelolaan proyek konstruksi dan perawatannya."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-5)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Input, {
    tone: "inverse",
    placeholder: "Masukkan alamat email"
  }), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "sm",
    fullWidth: true
  }, "Berlangganan")))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: 'var(--space-6) var(--gutter-page) var(--space-10)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border-inverse)',
      marginBottom: 'var(--space-6)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-6)',
      alignItems: 'center',
      flexWrap: 'wrap',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      letterSpacing: '0.04em',
      color: 'var(--text-on-inverse-secondary)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 ARKAVENA. All rights reserved."), /*#__PURE__*/React.createElement(FooterLink, {
    small: true
  }, "Kebijakan Privasi"), /*#__PURE__*/React.createElement("span", null, "\u2022"), /*#__PURE__*/React.createElement(FooterLink, {
    small: true
  }, "Syarat & Ketentuan"))));
}
function FooterLink({
  children,
  small
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      fontFamily: small ? 'var(--font-mono)' : 'var(--font-body)',
      fontSize: small ? 'var(--text-2xs)' : 'var(--text-sm)',
      color: h ? 'var(--gold-400)' : 'var(--text-on-inverse-secondary)',
      border: 0,
      transition: 'var(--transition-control)'
    }
  }, children);
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Footer.jsx", error: String((e && e.message) || e) }); }

// components/navigation/MobileNav.jsx
try { (() => {
function MobileNav({
  open = false,
  items = [],
  active,
  onNavigate,
  onClose,
  cta,
  onCta,
  logoSrc
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = e => e.key === 'Escape' && onClose && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    "data-theme": "inverse",
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 70,
      background: 'var(--navy-950)',
      display: 'flex',
      flexDirection: 'column',
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      padding: 'var(--space-6) var(--gutter-page)',
      borderBottom: '1px solid var(--border-inverse)',
      flex: 'none'
    }
  }, logoSrc ? /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "ARKAVENA",
    style: {
      height: 36
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      letterSpacing: '0.2em',
      color: 'var(--text-inverse)'
    }
  }, "ARKAVENA"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Tutup menu",
    style: {
      marginLeft: 'auto',
      background: 'none',
      border: 0,
      color: 'var(--text-inverse)',
      cursor: 'pointer',
      display: 'flex',
      padding: 4
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 24
  }))), /*#__PURE__*/React.createElement("nav", {
    style: {
      padding: 'var(--space-6) 0',
      flex: 1
    }
  }, items.map(it => /*#__PURE__*/React.createElement("button", {
    key: it.id,
    onClick: () => {
      onNavigate && onNavigate(it.id);
      onClose && onClose();
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      width: '100%',
      minHeight: 56,
      padding: '0 var(--gutter-page)',
      background: 'none',
      border: 0,
      borderBottom: '1px solid var(--border-inverse)',
      borderLeft: '2px solid ' + (active === it.id ? 'var(--accent)' : 'transparent'),
      cursor: 'pointer',
      textAlign: 'left',
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: 'var(--text-xl)',
      letterSpacing: 'var(--tracking-snug)',
      color: active === it.id ? 'var(--text-inverse)' : 'var(--text-inverse-secondary)'
    }
  }, it.label, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-right",
    size: 18,
    style: {
      marginLeft: 'auto',
      opacity: .4
    }
  })))), cta && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-7) var(--gutter-page) var(--space-10)',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "lg",
    fullWidth: true,
    onClick: () => {
      onCta && onCta();
      onClose && onClose();
    }
  }, cta)));
}
Object.assign(__ds_scope, { MobileNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/MobileNav.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Header.jsx
try { (() => {
function Header({
  items = [],
  active,
  onNavigate,
  cta = 'Konsultasikan proyek',
  onCta,
  logoSrc,
  transparent = false,
  style
}) {
  const [compact, setCompact] = React.useState(false);
  const [drawer, setDrawer] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia('(max-width:900px)');
    const on = () => setCompact(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 40,
      background: transparent ? 'rgb(14 22 38 / 0.92)' : 'var(--navy-900)',
      backdropFilter: transparent ? 'blur(12px)' : undefined,
      borderBottom: '1px solid var(--border-inverse)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      paddingInline: 'var(--gutter-page)',
      height: 'clamp(64px,7vw,80px)',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-10)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate(items[0]?.id);
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      border: 0,
      flex: 'none'
    }
  }, logoSrc ? /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "ARKAVENA",
    style: {
      height: 42,
      display: 'block'
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      letterSpacing: '0.22em',
      color: 'var(--text-on-inverse)',
      fontSize: 'var(--text-lg)'
    }
  }, "ARKAVENA")), !compact && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 'clamp(20px,2.2vw,38px)',
      marginLeft: 'auto',
      alignItems: 'center'
    }
  }, items.map(it => /*#__PURE__*/React.createElement(NavLink, {
    key: it.id,
    item: it,
    active: active === it.id,
    onClick: () => onNavigate && onNavigate(it.id)
  }))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "sm",
    onClick: onCta,
    style: {
      marginLeft: 'var(--space-6)'
    }
  }, cta)), compact && /*#__PURE__*/React.createElement("button", {
    onClick: () => setDrawer(true),
    "aria-label": "Buka menu",
    style: {
      marginLeft: 'auto',
      background: 'none',
      border: 0,
      color: 'var(--bone-050)',
      cursor: 'pointer',
      display: 'flex',
      padding: 8,
      minHeight: 44,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "menu",
    size: 24
  })))), /*#__PURE__*/React.createElement(__ds_scope.MobileNav, {
    open: drawer,
    items: items,
    active: active,
    onNavigate: onNavigate,
    onClose: () => setDrawer(false),
    cta: cta,
    onCta: onCta,
    logoSrc: logoSrc
  }));
}
function NavLink({
  item,
  active,
  onClick
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onClick();
    },
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--weight-medium)',
      color: active || h ? 'var(--text-on-inverse)' : 'var(--navy-300)',
      border: 0,
      paddingBottom: 3,
      borderBottom: '2px solid ' + (active ? 'var(--gold-500)' : 'transparent'),
      transition: 'var(--transition-control)'
    }
  }, item.label);
}
Object.assign(__ds_scope, { Header });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Header.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  items = [],
  value,
  onChange,
  tone = 'default',
  style
}) {
  const inv = tone === 'inverse';
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'flex',
      gap: 'var(--space-8)',
      borderBottom: '1px solid ' + (inv ? 'var(--border-inverse)' : 'var(--border-subtle)'),
      ...style
    }
  }, items.map(it => {
    const on = value === it.id;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      role: "tab",
      "aria-selected": on,
      onClick: () => onChange && onChange(it.id),
      style: {
        background: 'none',
        border: 0,
        cursor: 'pointer',
        padding: '0 0 12px',
        fontFamily: 'var(--font-display)',
        fontWeight: 'var(--weight-medium)',
        fontSize: 'var(--text-base)',
        color: on ? inv ? 'var(--text-on-inverse)' : 'var(--text-primary)' : inv ? 'var(--text-on-inverse-secondary)' : 'var(--text-muted)',
        borderBottom: '2px solid ' + (on ? 'var(--gold-500)' : 'transparent'),
        marginBottom: -1,
        transition: 'var(--transition-control)'
      }
    }, it.label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/overlay/Dialog.jsx
try { (() => {
function Dialog({
  open = false,
  title,
  label,
  onClose,
  footer,
  width = 560,
  children,
  style
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 80,
      display: 'grid',
      placeItems: 'center',
      padding: 'var(--space-8)',
      background: 'rgb(8 13 24 / 0.62)',
      overflowY: 'auto'
    },
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    onClick: e => e.stopPropagation(),
    style: {
      width: '100%',
      maxWidth: width,
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-overlay)',
      maxHeight: '100%',
      display: 'flex',
      flexDirection: 'column',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 'var(--space-6)',
      padding: 'var(--space-8) var(--space-8) var(--space-6)',
      borderBottom: '1px solid var(--border-subtle)',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-3xs)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--text-accent)',
      marginBottom: 'var(--space-3)'
    }
  }, label), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-bold)',
      fontSize: 'var(--text-xl)',
      letterSpacing: 'var(--tracking-snug)',
      lineHeight: 'var(--leading-snug)'
    }
  }, title)), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Tutup",
    style: {
      marginLeft: 'auto',
      background: 'none',
      border: 0,
      cursor: 'pointer',
      color: 'var(--text-muted)',
      display: 'flex',
      padding: 2
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 20
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-8)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--text-secondary)',
      overflowY: 'auto',
      minHeight: 0
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-6) var(--space-8)',
      borderTop: '1px solid var(--border-subtle)',
      background: 'var(--surface-sunken)',
      display: 'flex',
      gap: 'var(--space-4)',
      justifyContent: 'flex-end',
      flex: 'none'
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/status/Callout.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const map = {
  ok: ['--signal-ok', '--signal-ok-soft', 'check'],
  hold: ['--signal-hold', '--signal-hold-soft', 'clock'],
  risk: ['--signal-risk', '--signal-risk-soft', 'alert-triangle'],
  info: ['--signal-info', '--signal-info-soft', 'info']
};
function Callout({
  status = 'info',
  title,
  children,
  style,
  ...rest
}) {
  const [edge, soft, icon] = map[status];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      gap: 'var(--space-4)',
      padding: 'var(--space-6)',
      background: `var(${soft})`,
      borderLeft: `2px solid var(${edge})`,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      color: `var(${edge})`,
      flex: 'none',
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--text-base)',
      color: 'var(--text-primary)'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: title ? 'var(--space-2)' : 0,
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--text-secondary)'
    }
  }, children)));
}
Object.assign(__ds_scope, { Callout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/status/Callout.jsx", error: String((e && e.message) || e) }); }

// components/status/StatusTag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const map = {
  ok: ['--signal-ok-soft', '#2E5B46'],
  hold: ['--signal-hold-soft', '#8A6430'],
  risk: ['--signal-risk-soft', '#8A3527'],
  info: ['--signal-info-soft', '#2F5D7C'],
  neutral: ['--surface-sunken', 'var(--text-secondary)']
};
function StatusTag({
  status = 'neutral',
  children,
  style,
  ...rest
}) {
  const [bg, fg] = map[status] || map.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-3xs)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      padding: '4px 9px',
      borderRadius: 'var(--radius-xs)',
      background: bg.startsWith('--') ? `var(${bg})` : bg,
      color: fg,
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { StatusTag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/status/StatusTag.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  tone = 'default',
  interactive = false,
  padding = 'var(--space-9)',
  radius = 'var(--radius-none)',
  children,
  style,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  const tones = {
    default: {
      background: 'var(--surface)',
      borderColor: 'var(--border)',
      color: 'var(--text)'
    },
    sunken: {
      background: 'var(--surface-sunken)',
      borderColor: 'var(--border-subtle)',
      color: 'var(--text-primary)'
    },
    inverse: {
      background: 'var(--navy-850)',
      borderColor: 'var(--border-inverse)',
      color: 'var(--text-on-inverse)'
    },
    accent: {
      background: 'var(--gold-100)',
      borderColor: 'var(--gold-200)',
      color: 'var(--text-primary)'
    }
  };
  const t = tones[tone];
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      border: '1px solid',
      borderRadius: radius,
      padding,
      transition: 'border-color var(--dur-fast) var(--ease-standard)',
      ...t,
      borderColor: interactive && h ? tone === 'inverse' ? 'var(--border-inverse-strong)' : 'var(--border-default)' : t.borderColor,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/FeatureItem.jsx
try { (() => {
function FeatureItem({
  icon,
  title,
  body,
  tone = 'default',
  layout = 'stack',
  style
}) {
  const inv = tone === 'inverse';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-5)',
      flexDirection: layout === 'stack' ? 'column' : 'row',
      alignItems: layout === 'stack' ? 'flex-start' : 'flex-start',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.IconTile, {
    name: icon,
    tone: inv ? 'inverse' : 'quiet'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--step-h4)',
      letterSpacing: 'var(--tracking-snug)',
      lineHeight: 'var(--leading-snug)',
      color: inv ? 'var(--text-on-inverse)' : 'var(--text-primary)'
    }
  }, title), body && /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--rhythm-tight)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--leading-relaxed)',
      color: inv ? 'var(--text-on-inverse-secondary)' : 'var(--text-secondary)',
      maxWidth: 'var(--measure-card)'
    }
  }, body)));
}
Object.assign(__ds_scope, { FeatureItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/FeatureItem.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/ProcessStep.jsx
try { (() => {
function ProcessStep({
  index,
  icon,
  title,
  body,
  tone = 'default',
  style
}) {
  const inv = tone === 'inverse';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-4)',
      paddingBottom: 'var(--space-4)',
      borderBottom: '1px solid ' + (inv ? 'var(--border-inverse)' : 'var(--border-subtle)')
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 28,
      height: 28,
      borderRadius: 'var(--radius-sm)',
      border: '1px solid ' + (inv ? 'var(--border-inverse)' : 'var(--border-subtle)'),
      display: 'grid',
      placeItems: 'center',
      color: inv ? 'var(--gold-400)' : 'var(--gold-700)',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 15
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-3xs)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: inv ? 'var(--text-on-inverse-secondary)' : 'var(--text-muted)'
    }
  }, "STEP ", String(index).padStart(2, '0'))), /*#__PURE__*/React.createElement("h3", {
    style: {
      marginTop: 'var(--space-6)',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--text-lg)',
      letterSpacing: 'var(--tracking-snug)',
      color: inv ? 'var(--text-on-inverse)' : 'var(--text-primary)'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--space-3)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--leading-relaxed)',
      color: inv ? 'var(--text-on-inverse-secondary)' : 'var(--text-secondary)',
      maxWidth: '30ch'
    }
  }, body));
}
Object.assign(__ds_scope, { ProcessStep });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/ProcessStep.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/RuledGrid.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function RuledGrid({
  columns = 2,
  minCell = 280,
  tone = 'default',
  padding = 'var(--space-9)',
  children,
  style,
  ...rest
}) {
  const items = React.Children.toArray(children);
  const line = tone === 'inverse' ? 'var(--border-inverse)' : 'var(--border)';
  const ref = React.useRef(null);
  const [cols, setCols] = React.useState(columns);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => {
      const w = e.contentRect.width;
      setCols(Math.max(1, Math.min(columns, Math.floor(w / minCell) || 1)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [columns, minCell]);
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    style: {
      display: 'grid',
      gridTemplateColumns: `repeat(${cols},minmax(0,1fr))`,
      border: '1px solid ' + line,
      background: tone === 'inverse' ? 'transparent' : 'var(--surface)',
      ...style
    }
  }, rest), items.map((c, i) => {
    const rows = Math.ceil(items.length / cols);
    const lastRow = Math.floor(i / cols) === rows - 1;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        padding,
        borderRight: (i + 1) % cols && i !== items.length - 1 ? '1px solid ' + line : 'none',
        borderBottom: lastRow ? 'none' : '1px solid ' + line,
        minWidth: 0
      }
    }, c);
  }));
}
Object.assign(__ds_scope, { RuledGrid });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/RuledGrid.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/StatBlock.jsx
try { (() => {
function StatBlock({
  figure,
  caption,
  tone = 'inverse',
  style
}) {
  const inv = tone === 'inverse';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 'var(--weight-bold)',
      fontSize: 'var(--text-2xl)',
      letterSpacing: '-0.01em',
      color: inv ? 'var(--gold-400)' : 'var(--gold-600)'
    }
  }, figure), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-2)',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-3xs)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: inv ? 'var(--text-on-inverse-secondary)' : 'var(--text-muted)'
    }
  }, caption));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/StatBlock.jsx", error: String((e && e.message) || e) }); }

// ui_kits/projectview/Shell.jsx
try { (() => {
const {
  Label,
  Icon,
  StatusTag,
  Button
} = window.ARKAVENADesignSystem_fbc301;
const NAV = [['gauge', 'Ringkasan', 'ringkasan'], ['bar-chart-3', 'Progres', 'progres'], ['wallet', 'Biaya', 'biaya'], ['file-text', 'Dokumen', 'dokumen'], ['git-pull-request', 'Perubahan', 'perubahan'], ['camera', 'Dokumentasi', 'dokumentasi'], ['life-buoy', 'Facility care', 'facility']];
function Sidebar({
  active,
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 252,
      flex: 'none',
      background: 'var(--navy-950)',
      borderRight: '1px solid var(--border-inverse)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-7) var(--space-7)',
      borderBottom: '1px solid var(--border-inverse)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-lockup-onnavy.png",
    alt: "ARKAVENA",
    style: {
      height: 38,
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement(Label, {
    tone: "muted",
    style: {
      marginTop: 'var(--space-5)'
    }
  }, "PROJECTVIEW")), /*#__PURE__*/React.createElement("nav", {
    style: {
      padding: 'var(--space-6) var(--space-4)',
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, NAV.map(([icon, label, id]) => /*#__PURE__*/React.createElement(NavRow, {
    key: id,
    icon: icon,
    label: label,
    active: active === id,
    onClick: () => onNavigate(id)
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      padding: 'var(--space-7)',
      borderTop: '1px solid var(--border-inverse)'
    }
  }, /*#__PURE__*/React.createElement(Label, {
    tone: "muted"
  }, "PENDAMPING PROYEK"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-5)',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--gold-500)',
      color: 'var(--navy-900)',
      display: 'grid',
      placeItems: 'center',
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 14,
      flex: 'none'
    }
  }, "RA"), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 'var(--text-sm)',
      color: 'var(--bone-050)'
    }
  }, "Rizal A."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      color: 'var(--navy-400)',
      letterSpacing: '0.04em'
    }
  }, "Project controller")))));
}
function NavRow({
  icon,
  label,
  active,
  onClick
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-5)',
      padding: '11px var(--space-5)',
      background: active ? 'rgb(255 255 255 / 0.06)' : h ? 'rgb(255 255 255 / 0.03)' : 'transparent',
      border: 0,
      borderLeft: '2px solid ' + (active ? 'var(--gold-500)' : 'transparent'),
      cursor: 'pointer',
      textAlign: 'left',
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: 'var(--text-sm)',
      color: active ? 'var(--bone-050)' : 'var(--navy-300)',
      transition: 'var(--transition-control)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 17
  }), label);
}
function Topbar({
  onApprove
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      borderBottom: '1px solid var(--border-subtle)',
      background: 'var(--surface-card)',
      padding: 'var(--space-6) var(--space-9)',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      letterSpacing: '0.06em',
      color: 'var(--text-muted)'
    }
  }, "PRJ-2508"), /*#__PURE__*/React.createElement(StatusTag, {
    status: "info"
  }, "Berjalan")), /*#__PURE__*/React.createElement("h1", {
    style: {
      marginTop: 'var(--space-3)',
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 'var(--text-xl)',
      letterSpacing: 'var(--tracking-snug)'
    }
  }, "Bangun baru ruko 3 unit \u2014 Surabaya Barat")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      gap: 'var(--space-4)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "download",
      size: 16
    })
  }, "Unduh laporan"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    onClick: onApprove
  }, "Tinjau perubahan")));
}
Object.assign(window, {
  Sidebar,
  Topbar
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/projectview/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/projectview/Views.jsx
try { (() => {
const {
  Label,
  Card,
  RuledGrid,
  FeatureItem,
  DataTable,
  ProgressMeter,
  StatusTag,
  Callout,
  Tabs,
  Button,
  Icon,
  SectionHeading,
  IconTile
} = window.ARKAVENADesignSystem_fbc301;
const PAD = {
  padding: 'var(--space-9)'
};
function Metric({
  label,
  value,
  sub,
  tone
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, {
    tone: "muted"
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-4)',
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: 'var(--text-2xl)',
      letterSpacing: '-0.01em',
      color: tone === 'risk' ? 'var(--signal-risk)' : 'var(--text-primary)'
    }
  }, value), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-2)',
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, sub));
}
function Ringkasan({
  onApprove
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: PAD
  }, /*#__PURE__*/React.createElement(RuledGrid, {
    columns: 4
  }, /*#__PURE__*/React.createElement(Metric, {
    label: "PROGRES FISIK",
    value: "62%",
    sub: "Rencana 68% \xB7 tertinggal 6%",
    tone: "risk"
  }), /*#__PURE__*/React.createElement(Metric, {
    label: "PENYERAPAN BIAYA",
    value: "54%",
    sub: "Rp 1,28 M dari Rp 2,37 M"
  }), /*#__PURE__*/React.createElement(Metric, {
    label: "PERUBAHAN DISETUJUI",
    value: "13",
    sub: "1 menunggu keputusan Anda"
  }), /*#__PURE__*/React.createElement(Metric, {
    label: "SERAH TERIMA",
    value: "18 Des",
    sub: "Bergeser 4 hari kerja"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-9)',
      display: 'grid',
      gridTemplateColumns: '7fr 5fr',
      gap: 'var(--space-8)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement(Callout, {
    status: "risk",
    title: "Perlu keputusan Anda"
  }, "Perubahan material lantai lantai 2 (CO-014) menunggu persetujuan sejak 19 Agu 2026. Menambah Rp 24.500.000 dan menggeser serah terima 4 hari kerja. ", /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onApprove();
    }
  }, "Tinjau perubahan \u2192")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, {
    style: {
      marginBottom: 'var(--space-6)'
    }
  }, "PROGRES PER PAKET PEKERJAAN"), /*#__PURE__*/React.createElement(Card, {
    padding: "var(--space-8)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement(ProgressMeter, {
    label: "STRUKTUR",
    value: 96,
    plan: 96
  }), /*#__PURE__*/React.createElement(ProgressMeter, {
    label: "ARSITEKTUR",
    value: 58,
    plan: 64
  }), /*#__PURE__*/React.createElement(ProgressMeter, {
    label: "MEP",
    value: 41,
    plan: 44
  }), /*#__PURE__*/React.createElement(ProgressMeter, {
    label: "FINISHING",
    value: 12,
    plan: 18
  })))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, {
    style: {
      marginBottom: 'var(--space-6)'
    }
  }, "PERUBAHAN TERAKHIR"), /*#__PURE__*/React.createElement(DataTable, {
    columns: [{
      key: 'id',
      label: 'ID',
      mono: true
    }, {
      key: 'item',
      label: 'Pekerjaan'
    }, {
      key: 'tgl',
      label: 'Diajukan',
      mono: true
    }, {
      key: 'st',
      label: 'Status'
    }, {
      key: 'nilai',
      label: 'Nilai',
      align: 'right',
      mono: true
    }],
    rows: [{
      id: 'CO-014',
      item: 'Ganti material lantai lt.2',
      tgl: '19 AGU',
      st: /*#__PURE__*/React.createElement(StatusTag, {
        status: "hold"
      }, "Menunggu"),
      nilai: 'Rp 24.500.000'
    }, {
      id: 'CO-013',
      item: 'Tambah titik lampu teras',
      tgl: '12 AGU',
      st: /*#__PURE__*/React.createElement(StatusTag, {
        status: "ok"
      }, "Disetujui"),
      nilai: 'Rp 3.200.000'
    }, {
      id: 'CO-012',
      item: 'Revisi dimensi kanopi depan',
      tgl: '05 AGU',
      st: /*#__PURE__*/React.createElement(StatusTag, {
        status: "ok"
      }, "Disetujui"),
      nilai: 'Rp 11.750.000'
    }, {
      id: 'CO-011',
      item: 'Penyesuaian elevasi carport',
      tgl: '28 JUL',
      st: /*#__PURE__*/React.createElement(StatusTag, {
        status: "neutral"
      }, "Ditolak"),
      nilai: 'Rp 0'
    }]
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, {
    style: {
      marginBottom: 'var(--space-6)'
    }
  }, "AKTIVITAS LAPANGAN"), /*#__PURE__*/React.createElement(Card, {
    padding: "0"
  }, [['hard-hat', 'Pengecoran plat lantai 2 zona B', '22 Agu 2026 &middot; 14 pekerja'], ['square-check', 'Pemeriksaan mutu beton kolom lulus', '21 Agu 2026 &middot; QC-0092'], ['camera', '18 foto progres diunggah', '21 Agu 2026 &middot; Zona A, B'], ['truck', 'Material keramik tahap 1 diterima', '20 Agu 2026 &middot; DO-1184']].map(([i, t, m], n) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      display: 'flex',
      gap: 'var(--space-5)',
      padding: 'var(--space-6) var(--space-7)',
      borderBottom: n < 3 ? '1px solid var(--border-subtle)' : 'none',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(IconTile, {
    name: i,
    size: 32,
    tone: "neutral"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-sm)',
      fontWeight: 500,
      lineHeight: 1.45,
      color: 'var(--text-primary)'
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 3,
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      letterSpacing: '0.04em',
      color: 'var(--text-muted)'
    },
    dangerouslySetInnerHTML: {
      __html: m
    }
  })))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, {
    style: {
      marginBottom: 'var(--space-6)'
    }
  }, "DOKUMEN KUNCI"), /*#__PURE__*/React.createElement(Card, {
    padding: "0"
  }, [['Kontrak & lampiran scope', 'PDF &middot; 2,4 MB'], ['Gambar kerja A-201 rev.C', 'PDF &middot; 8,1 MB'], ['Laporan mingguan W-33', 'PDF &middot; 1,2 MB'], ['Berita acara CO-013', 'PDF &middot; 340 KB']].map(([t, m], n) => /*#__PURE__*/React.createElement("a", {
    key: n,
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-5)',
      padding: 'var(--space-5) var(--space-7)',
      borderBottom: n < 3 ? '1px solid var(--border-subtle)' : 'none',
      border: 0,
      color: 'inherit'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "file-text",
    size: 17,
    style: {
      color: 'var(--text-muted)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 'var(--text-sm)',
      fontWeight: 500,
      color: 'var(--text-primary)'
    }
  }, t), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginTop: 2,
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      color: 'var(--text-muted)',
      letterSpacing: '0.04em'
    }
  }, m)), /*#__PURE__*/React.createElement(Icon, {
    name: "download",
    size: 16,
    style: {
      marginLeft: 'auto',
      color: 'var(--text-muted)'
    }
  }))))))));
}
function Placeholder({
  title
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...PAD,
      minHeight: 420
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    label: "BELUM DIRANCANG",
    title: title
  }, /*#__PURE__*/React.createElement("p", null, "Tampilan ini belum tersedia dalam materi sumber yang diberikan, sehingga sengaja dibiarkan kosong daripada dikira-kira.")));
}
Object.assign(window, {
  Ringkasan,
  Placeholder
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/projectview/Views.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
const {
  Button,
  StatBlock,
  Icon,
  ImageSlot
} = window.ARKAVENADesignSystem_fbc301;

/* Hero v2 — hierarchy: eyebrow, headline capped at --measure-hero, ONE lede,
   supporting copy demoted into a two-column band, CTAs on their own row,
   proof bar on a separate deep-navy band. Scrim lightened so the photograph survives. */
function Hero({
  onCta
}) {
  return /*#__PURE__*/React.createElement("section", {
    "data-theme": "inverse",
    style: {
      position: 'relative',
      background: 'var(--navy-900)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid'
    }
  }, /*#__PURE__*/React.createElement(ImageSlot, {
    name: "HERO_PROJECT_IMAGE",
    ratio: "21:9",
    ratioMobile: "4:5",
    focal: "62% 44%",
    overlay: "strong",
    intent: "Structure mid-build, workers active, real city context behind",
    chrome: "name",
    style: {
      gridArea: '1 / 1',
      width: '100%',
      height: '100%',
      minHeight: '100%'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridArea: '1 / 1',
      position: 'relative',
      zIndex: 1,
      width: '100%',
      maxWidth: 'var(--container)',
      marginInline: 'auto',
      paddingInline: 'var(--gutter-page)',
      paddingBlock: 'var(--rhythm-section-open)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "arka-label",
    style: {
      color: 'var(--gold-400)'
    }
  }, "CONSTRUCTION \u2022 RENOVATION \u2022 FACILITY CARE"), /*#__PURE__*/React.createElement("h1", {
    style: {
      marginTop: 'var(--space-9)',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-bold)',
      fontSize: 'var(--step-hero)',
      lineHeight: 'var(--leading-hero)',
      letterSpacing: 'var(--tracking-hero)',
      color: 'var(--bone-050)',
      maxWidth: '24ch'
    }
  }, "Bangunan bukan investasi terbesar Anda.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 'var(--weight-medium)',
      color: 'var(--navy-200)'
    }
  }, "Yang lebih berharga adalah kendali atas proses membangunnya.")), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--rhythm-stack)',
      fontSize: 'var(--step-lede)',
      lineHeight: 'var(--leading-normal)',
      color: 'var(--bone-200)',
      maxWidth: 'var(--measure-lede)'
    }
  }, "Kami membantu pemilik properti menjaga seluruh proses tetap transparan, terdokumentasi, dan berada dalam kendali hingga proyek selesai."), /*#__PURE__*/React.createElement("div", {
    className: "arka-cta-row",
    style: {
      marginTop: 'var(--rhythm-block)',
      display: 'flex',
      gap: 'var(--space-5)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    onClick: onCta
  }, "Diskusikan proyek Anda"), /*#__PURE__*/React.createElement(Button, {
    variant: "inverse",
    size: "lg",
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 18
    })
  }, "Lihat cara kami bekerja")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--rhythm-block)',
      paddingTop: 'var(--rhythm-stack)',
      borderTop: '1px solid var(--border-inverse)',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
      gap: 'var(--rhythm-stack) var(--space-11)',
      maxWidth: 840
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--navy-300)'
    }
  }, "Membangun, merenovasi, atau merawat properti bukan hanya tentang pekerjaan konstruksi."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--navy-300)'
    }
  }, "Yang menentukan keberhasilan adalah bagaimana setiap keputusan, perubahan, biaya, kualitas, dan progres dikelola sejak hari pertama.")))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      borderTop: '1px solid var(--border-inverse)',
      background: 'var(--navy-950)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 'var(--container)',
      marginInline: 'auto',
      paddingInline: 'var(--gutter-page)',
      paddingBlock: 'var(--space-9)',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))',
      gap: 'var(--rhythm-stack)'
    }
  }, /*#__PURE__*/React.createElement(StatBlock, {
    figure: "[SLOT]",
    caption: "Scope & transparansi"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    figure: "[SLOT]",
    caption: "Pengendalian biaya"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    figure: "[SLOT]",
    caption: "Laporan berkala"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    figure: "[SLOT]",
    caption: "Wilayah layanan"
  }))));
}
Object.assign(window, {
  Hero
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomeSections.jsx
try { (() => {
const {
  SectionShell,
  SectionIntro,
  ImageSlot,
  Button,
  Icon,
  IconTile,
  StatusTag,
  RuledGrid,
  FeatureItem,
  Label
} = window.ARKAVENADesignSystem_fbc301;
const SPLIT = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))',
  gap: 'var(--rhythm-block) var(--space-11)',
  alignItems: 'start'
};

/* ---- 05 SERVICES — editorial rows, not four generic cards.
   Each service is a full-width record: index, portrait image slot, name,
   the accomplishment it delivers, and a mono scope line. ---- */
function ServicesSection({
  onOpen
}) {
  const svc = [['01', 'Construction / Design & Build', 'SERVICE_CONSTRUCTION_IMAGE', 'Rumah tinggal, ruko, dan bangunan komersial skala menengah — dibangun dengan scope yang disepakati sejak awal.', 'Perencanaan \u00B7 Pelaksanaan \u00B7 Serah terima'], ['02', 'Renovasi', 'SERVICE_RENOVATION_IMAGE', 'Penambahan ruang, perbaikan struktur, dan peningkatan fungsi bangunan yang sudah berdiri.', 'Survey \u00B7 Struktur \u00B7 Finishing'], ['03', 'Project Management / Project Control', 'SERVICE_PROJECT_CONTROL_IMAGE', 'Pengendalian scope, biaya, mutu, dan waktu untuk proyek yang dikerjakan pihak lain. Kami mewakili kepentingan Anda.', 'Owner representative \u00B7 Cost control \u00B7 QC'], ['04', 'Facility Care', 'SERVICE_FACILITY_IMAGE', 'Perawatan berkala gedung dan fasilitas setelah proyek selesai, agar bangunan tetap terjaga nilainya.', 'Kontrak berkala \u00B7 Inspeksi \u00B7 Perbaikan']];
  return /*#__PURE__*/React.createElement(SectionShell, {
    ground: "light",
    rhythm: "standard",
    id: "layanan"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 'var(--space-9)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(SectionIntro, {
    eyebrow: "LAYANAN",
    title: "Empat cara kami bekerja bersama pemilik properti",
    lede: "Setiap layanan menjawab satu pertanyaan yang sama: apa yang sebenarnya Anda capai."
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "tertiary",
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 17
    }),
    onClick: onOpen
  }, "Diskusikan kebutuhan Anda")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--rhythm-block)',
      borderTop: '1px solid var(--border)'
    }
  }, svc.map(([n, title, slot, body, scope]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))',
      gap: 'var(--rhythm-stack) var(--space-10)',
      alignItems: 'start',
      paddingBlock: 'var(--rhythm-stack)',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-6)',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      letterSpacing: 'var(--tracking-meta)',
      color: 'var(--text-accent)',
      paddingTop: 4,
      flex: 'none'
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--step-h3)',
      letterSpacing: 'var(--tracking-snug)',
      lineHeight: 'var(--leading-snug)'
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    className: "arka-meta",
    style: {
      display: 'block',
      marginTop: 'var(--space-4)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-label)',
      fontSize: 'var(--text-3xs)'
    }
  }, scope))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-base)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--text-secondary)'
    }
  }, body), /*#__PURE__*/React.createElement(ImageSlot, {
    name: slot,
    ratio: "3:2",
    ratioMobile: "3:2",
    tone: "light",
    intent: "Lihat imagery.md"
  })))));
}

/* ---- 06 PROOF — one large editorial image with metadata, two portrait companions.
   No invented project names, locations, clients, or outcomes. ---- */
function ProofSection() {
  return /*#__PURE__*/React.createElement(SectionShell, {
    ground: "dark",
    rhythm: "open",
    seam: true,
    id: "proyek"
  }, /*#__PURE__*/React.createElement("div", {
    style: SPLIT
  }, /*#__PURE__*/React.createElement(SectionIntro, {
    eyebrow: "PROYEK",
    title: "Bangunan nyata, lokasi nyata, pekerjaan nyata.",
    lede: "Setiap proyek yang kami tangani berdiri di lokasi yang dapat kami awasi secara langsung."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 'var(--space-10)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "arka-meta",
    style: {
      display: 'block',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-label)',
      fontSize: 'var(--text-3xs)',
      color: 'var(--gold-400)'
    }
  }, "[PROJECT PROOF SLOT]"), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--space-5)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--text-secondary)'
    }
  }, "Nama proyek, lokasi, lingkup, dan hasil akan diisi setelah data proyek nyata tersedia. Tidak ada klaim yang dibuat sebelum itu."))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--rhythm-block)'
    }
  }, /*#__PURE__*/React.createElement(ImageSlot, {
    name: "PROJECT_IMAGE_01",
    ratio: "3:2",
    ratioMobile: "4:5",
    focal: "50% 45%",
    overlay: "soft",
    intent: "Lead editorial project image"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      padding: 'var(--space-9)',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 'var(--space-7)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "arka-meta",
    style: {
      display: 'block',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-label)',
      fontSize: 'var(--text-3xs)',
      color: 'var(--gold-400)'
    }
  }, "[PROJECT CATEGORY SLOT]"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-4)',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--step-h3)',
      color: 'var(--bone-050)',
      letterSpacing: 'var(--tracking-snug)'
    }
  }, "[PROJECT NAME SLOT]"), /*#__PURE__*/React.createElement("span", {
    className: "arka-meta",
    style: {
      display: 'block',
      marginTop: 'var(--space-3)',
      color: 'rgb(255 255 255 / 0.6)'
    }
  }, "[LOCATION SLOT] \xB7 [SCOPE SLOT]")), /*#__PURE__*/React.createElement(StatusTag, {
    status: "info"
  }, "[STATUS SLOT]"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-1)',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))',
      gap: 'var(--space-1)'
    }
  }, ['PROJECT_IMAGE_02', 'PROJECT_IMAGE_03'].map(n => /*#__PURE__*/React.createElement(ImageSlot, {
    key: n,
    name: n,
    ratio: "4:5",
    ratioMobile: "4:5",
    overlay: "soft",
    intent: "Secondary project, portrait crop"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      padding: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "arka-meta",
    style: {
      display: 'block',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-label)',
      fontSize: 'var(--text-3xs)',
      color: 'var(--gold-400)'
    }
  }, "[CATEGORY SLOT]"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-3)',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-medium)',
      fontSize: 'var(--step-h4)',
      color: 'var(--bone-050)'
    }
  }, "[PROJECT NAME SLOT]")))))));
}

/* ---- 07 TRUST — why the approach differs. No certifications, no numbers. ---- */
function TrustSection() {
  const why = [['user-round-check', 'Berpihak pada pemilik', 'Kami bekerja dari sudut pandang pemilik properti, bukan dari sudut pandang pelaksana pekerjaan.'], ['ruler', 'Kendali yang terstruktur', 'Scope, biaya, mutu, dan waktu dikelola sebagai satu sistem, bukan empat urusan terpisah.'], ['archive', 'Disiplin dokumentasi', 'Setiap keputusan dan perubahan memiliki catatan yang dapat ditelusuri kembali.'], ['hard-hat', 'Pengetahuan lapangan', 'Keputusan kami lahir dari pengalaman membangun, bukan dari teori manajemen.']];
  return /*#__PURE__*/React.createElement(SectionShell, {
    ground: "light",
    rhythm: "standard",
    grid: true,
    id: "tentang"
  }, /*#__PURE__*/React.createElement("div", {
    style: SPLIT
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionIntro, {
    eyebrow: "MENGAPA ARKAVENA",
    rule: true,
    title: "Kami mengelola prosesnya, bukan hanya mengerjakan pekerjaannya.",
    lede: "Perbedaannya bukan pada alat atau ukuran tim, melainkan pada cara setiap keputusan diambil dan dicatat."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--rhythm-block)'
    }
  }, /*#__PURE__*/React.createElement(ImageSlot, {
    name: "DOCUMENTATION_IMAGE",
    ratio: "4:3",
    ratioMobile: "3:2",
    tone: "light",
    intent: "Photo log, marked drawing, signed record"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--rhythm-stack)'
    }
  }, why.map(([i, t, b]) => /*#__PURE__*/React.createElement(FeatureItem, {
    key: t,
    layout: "inline",
    icon: i,
    title: t,
    body: b
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-5)',
      paddingTop: 'var(--rhythm-stack)',
      borderTop: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "arka-meta",
    style: {
      display: 'block',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-label)',
      fontSize: 'var(--text-3xs)',
      color: 'var(--text-accent)'
    }
  }, "[CLIENT TESTIMONIAL SLOT]"), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--space-5)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--text-muted)'
    }
  }, "Testimoni klien akan ditampilkan di sini setelah tersedia dengan persetujuan pemilik proyek.")))));
}

/* ---- 08 PROJECTVIEW — a tool for visibility. Deliberately secondary. ---- */
function ProjectViewSection() {
  return /*#__PURE__*/React.createElement(SectionShell, {
    ground: "alt",
    rhythm: "tight",
    id: "projectview"
  }, /*#__PURE__*/React.createElement("div", {
    style: SPLIT
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionIntro, {
    eyebrow: "PROJECTVIEW",
    size: "h3",
    title: "Visibilitas proyek tanpa harus selalu ke lokasi.",
    lede: "ProjectView adalah cara kami menyampaikan progres, biaya, dan dokumentasi kepada pemilik proyek secara berkala."
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--rhythm-stack)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--text-secondary)'
    }
  }, "Ini bukan produk perangkat lunak yang kami jual. Ini alat kerja yang mengurangi ketidakpastian Anda selama proyek berjalan."), /*#__PURE__*/React.createElement("span", {
    className: "arka-meta",
    style: {
      display: 'block',
      marginTop: 'var(--rhythm-stack)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-label)',
      fontSize: 'var(--text-3xs)',
      color: 'var(--text-accent)'
    }
  }, "[PROJECTVIEW SCOPE SLOT \u2014 FUNGSI FINAL BELUM DIKONFIRMASI]")), /*#__PURE__*/React.createElement(ImageSlot, {
    name: "PROJECTVIEW_UI_IMAGE",
    ratio: "16:9",
    ratioMobile: "3:2",
    tone: "light",
    intent: "Real ProjectView screen \u2014 do not mock a fake dashboard"
  })));
}
Object.assign(window, {
  ServicesSection,
  ProofSection,
  TrustSection,
  ProjectViewSection
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomeSections.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Sections.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const NS = window.ARKAVENADesignSystem_fbc301;
const {
  RuledGrid,
  FeatureItem,
  ProcessStep,
  Button,
  Icon,
  Card,
  StatusTag
} = NS;
/* Resolved with fallbacks so a stale or mid-compile bundle degrades instead of blanking the page. */
const GROUND = {
  light: 'var(--bone-100)',
  alt: 'var(--bone-200)',
  dark: 'var(--navy-900)',
  deep: 'var(--navy-950)'
};
const RH = {
  open: 'var(--rhythm-section-open)',
  standard: 'var(--rhythm-section)',
  tight: 'var(--rhythm-section-tight)'
};
const SectionShell = NS.SectionShell || function ({
  ground = 'light',
  rhythm = 'standard',
  grid,
  seam,
  width,
  children,
  style,
  innerStyle,
  ...p
}) {
  const inv = ground === 'dark' || ground === 'deep';
  return /*#__PURE__*/React.createElement("section", _extends({
    "data-theme": inv ? 'inverse' : undefined,
    className: grid ? 'arka-grid' : undefined,
    style: {
      background: GROUND[ground],
      borderTop: seam ? '1px solid var(--seam)' : undefined,
      ...style
    }
  }, p), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: width === 'text' ? 'var(--container-text)' : 'var(--container)',
      marginInline: 'auto',
      paddingInline: 'var(--gutter-page)',
      paddingBlock: RH[rhythm],
      ...innerStyle
    }
  }, children));
};
const SectionIntro = NS.SectionIntro || function ({
  eyebrow,
  title,
  lede,
  meta,
  align = 'left',
  rule,
  size = 'h2'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: align
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    className: "arka-label"
  }, eyebrow), rule && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 1,
      background: 'var(--accent)',
      margin: align === 'center' ? 'var(--space-6) auto 0' : 'var(--space-6) 0 0'
    }
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 'var(--space-7)',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: size === 'h3' ? 'var(--step-h3)' : 'var(--step-h2)',
      lineHeight: 'var(--leading-tight)',
      letterSpacing: 'var(--tracking-tight)',
      maxWidth: 'var(--measure-title)',
      marginInline: align === 'center' ? 'auto' : undefined
    }
  }, title), lede && /*#__PURE__*/React.createElement("p", {
    className: "arka-lede",
    style: {
      marginTop: 'var(--space-7)',
      marginInline: align === 'center' ? 'auto' : undefined
    }
  }, lede), meta && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--rhythm-stack)',
      color: 'var(--text-secondary)',
      maxWidth: 'var(--measure-body)',
      marginInline: align === 'center' ? 'auto' : undefined
    }
  }, meta));
};
const SPLIT = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))',
  gap: 'var(--rhythm-block) var(--space-11)',
  alignItems: 'start'
};
function ProblemSection() {
  return /*#__PURE__*/React.createElement(SectionShell, {
    ground: "dark",
    rhythm: "standard",
    grid: true
  }, /*#__PURE__*/React.createElement("div", {
    style: SPLIT
  }, /*#__PURE__*/React.createElement(SectionIntro, {
    eyebrow: "MASALAH",
    title: "Mengapa banyak proyek menjadi lebih sulit dari yang seharusnya?",
    lede: "Sebagian besar proyek tidak bermasalah karena kurangnya tenaga kerja."
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-base)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--text-secondary)',
      paddingTop: 'var(--space-10)'
    }
  }, "Masalah justru muncul ketika proses berjalan tanpa sistem yang jelas. Tanpa dokumentasi, komunikasi yang baik, dan pengendalian yang konsisten, proyek yang seharusnya sederhana dapat berubah menjadi sumber stres, pembengkakan biaya, dan keterlambatan.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--rhythm-block)'
    }
  }, /*#__PURE__*/React.createElement(ImageSlot, {
    name: "SITE_ACTIVITY_IMAGE",
    ratio: "3:2",
    ratioMobile: "4:3",
    overlay: "flat",
    intent: "Unresolved site conditions \u2014 scaffolding, stacked material, partial work"
  })), /*#__PURE__*/React.createElement(RuledGrid, {
    columns: 2,
    tone: "inverse",
    style: {
      marginTop: 'var(--rhythm-block)'
    }
  }, /*#__PURE__*/React.createElement(FeatureItem, {
    tone: "inverse",
    icon: "alert-triangle",
    title: "Biaya sulit dikendalikan",
    body: "Perubahan pekerjaan yang tidak tercatat sering menyebabkan anggaran berkembang tanpa disadari."
  }), /*#__PURE__*/React.createElement(FeatureItem, {
    tone: "inverse",
    icon: "eye-off",
    title: "Progress tidak transparan",
    body: "Pemilik proyek sering tidak mengetahui pekerjaan apa yang sudah selesai dan apa yang sedang berjalan."
  }), /*#__PURE__*/React.createElement(FeatureItem, {
    tone: "inverse",
    icon: "unplug",
    title: "Komunikasi terputus",
    body: "Instruksi yang tersebar di banyak kanal membuat keputusan sulit dilacak."
  }), /*#__PURE__*/React.createElement(FeatureItem, {
    tone: "inverse",
    icon: "shield-alert",
    title: "Kualitas tidak konsisten",
    body: "Tanpa pemeriksaan bertahap, kesalahan baru ditemukan setelah pekerjaan selesai."
  })));
}
function MethodSection() {
  const items = [['target', 'Scope yang jelas', 'Seluruh ruang lingkup pekerjaan disepakati sejak awal sehingga semua pihak memahami apa yang akan dikerjakan.'], ['file-pen', 'Dokumentasi perubahan', 'Setiap perubahan dibahas, dicatat, dan disetujui sebelum dilaksanakan.'], ['activity', 'Monitoring berkala', 'Klien memperoleh laporan perkembangan proyek secara berkala tanpa harus selalu berada di lokasi.'], ['square-check', 'Quality control', 'Setiap tahapan pekerjaan diperiksa sebelum berlanjut ke tahap berikutnya.'], ['share-2', 'Komunikasi terpusat', 'Seluruh koordinasi dilakukan melalui jalur komunikasi yang jelas sehingga informasi tidak terpecah.']];
  return /*#__PURE__*/React.createElement(SectionShell, {
    ground: "light",
    rhythm: "open",
    seam: true
  }, /*#__PURE__*/React.createElement("div", {
    style: SPLIT
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionIntro, {
    eyebrow: "METODE",
    rule: true,
    title: "Cara kami menjaga proyek tetap dalam kendali",
    lede: "Kami percaya bahwa hasil terbaik lahir dari proses yang dapat dipertanggungjawabkan.",
    meta: /*#__PURE__*/React.createElement("p", null, "Karena itu kami membangun setiap proyek menggunakan sistem kerja yang mengutamakan transparansi, koordinasi, dan dokumentasi.")
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    style: {
      marginTop: 'var(--rhythm-stack)'
    }
  }, "Pelajari cara kami mengelola proyek")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--rhythm-stack)'
    }
  }, items.map(([i, t, b]) => /*#__PURE__*/React.createElement(FeatureItem, {
    key: t,
    layout: "inline",
    icon: i,
    title: t,
    body: b
  })))));
}
function ProcessSection() {
  const steps = [['message-circle', 'Diskusi awal', 'Kami memahami kebutuhan, tujuan, dan kondisi proyek Anda.'], ['map', 'Survey lokasi', 'Tim melakukan peninjauan untuk memperoleh gambaran teknis secara langsung.'], ['clipboard-list', 'Perencanaan', 'Kami menyusun ruang lingkup pekerjaan, estimasi biaya, dan pendekatan pelaksanaan.'], ['handshake', 'Kesepakatan', 'Seluruh pekerjaan disepakati sebelum proyek dimulai.'], ['wrench', 'Pelaksanaan', 'Tim menjalankan pekerjaan sesuai rencana yang telah disetujui.'], ['bar-chart-3', 'Monitoring', 'Kami memberikan laporan perkembangan proyek secara berkala.'], ['key', 'Serah terima', 'Kami memastikan pekerjaan selesai sesuai standar yang telah ditetapkan.']];
  return /*#__PURE__*/React.createElement(SectionShell, {
    ground: "alt",
    rhythm: "tight"
  }, /*#__PURE__*/React.createElement(SectionIntro, {
    eyebrow: "PROSES",
    title: "Apa yang akan terjadi setelah Anda menghubungi kami?",
    lede: "Kami menggunakan proses yang jelas agar setiap tahap proyek dapat dipahami sejak awal."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--rhythm-block)',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))',
      gap: 'var(--space-11) var(--space-9)'
    }
  }, steps.map(([i, t, b], n) => /*#__PURE__*/React.createElement(ProcessStep, {
    key: t,
    index: n + 1,
    icon: i,
    title: t,
    body: b
  }))));
}
function ServicesSection({
  onOpen
}) {
  const svc = [['building-2', 'Bangun baru', 'Rumah tinggal, ruko, dan bangunan komersial skala menengah.', 'Residential \u00B7 Komersial'], ['hammer', 'Renovasi', 'Penambahan ruang, perbaikan struktur, dan peningkatan fungsi bangunan.', 'Terukur \u00B7 Terdokumentasi'], ['clipboard-check', 'Project management', 'Pengendalian scope, biaya, mutu, dan waktu untuk proyek yang dikerjakan pihak lain.', 'Owner representative'], ['life-buoy', 'Facility care', 'Perawatan berkala gedung dan fasilitas setelah proyek selesai.', 'Kontrak berkala']];
  return /*#__PURE__*/React.createElement(SectionShell, {
    ground: "light",
    rhythm: "standard"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 'var(--space-9)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(SectionIntro, {
    eyebrow: "LAYANAN",
    title: "Empat cara kami bekerja bersama pemilik properti"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "tertiary",
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 17
    }),
    onClick: onOpen
  }, "Lihat portofolio proyek")), /*#__PURE__*/React.createElement(RuledGrid, {
    columns: 4,
    minCell: 250,
    style: {
      marginTop: 'var(--rhythm-block)'
    }
  }, svc.map(([i, t, b, tag]) => /*#__PURE__*/React.createElement("div", {
    key: t
  }, /*#__PURE__*/React.createElement(FeatureItem, {
    icon: i,
    title: t,
    body: b
  }), /*#__PURE__*/React.createElement("span", {
    className: "arka-meta",
    style: {
      display: 'block',
      marginTop: 'var(--rhythm-stack)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-label)',
      fontSize: 'var(--text-3xs)'
    }
  }, tag)))));
}
function RegionSection() {
  const rows = [['PRJ-2411', 'Renovasi rumah 2 lantai', 'Sidoarjo', 'Selesai', 'ok'], ['PRJ-2508', 'Bangun baru ruko 3 unit', 'Surabaya Barat', 'Berjalan', 'info'], ['PRJ-2512', 'Facility care gedung kantor', 'Gresik', 'Kontrak berkala', 'ok']];
  return /*#__PURE__*/React.createElement(SectionShell, {
    ground: "alt",
    rhythm: "tight"
  }, /*#__PURE__*/React.createElement("div", {
    style: SPLIT
  }, /*#__PURE__*/React.createElement(SectionIntro, {
    eyebrow: "WILAYAH",
    title: "Surabaya, Sidoarjo, dan Gresik",
    lede: "Kami bekerja pada wilayah yang dapat kami awasi secara langsung, sehingga pengendalian mutu dan progres tetap dapat dipertanggungjawabkan."
  }), /*#__PURE__*/React.createElement(Card, {
    padding: "0"
  }, rows.map(([id, t, loc, st, tone], i) => /*#__PURE__*/React.createElement("div", {
    key: id,
    style: {
      display: 'grid',
      gridTemplateColumns: 'auto 1fr auto auto',
      gap: 'var(--space-6)',
      alignItems: 'center',
      padding: 'var(--space-6) var(--space-7)',
      borderBottom: i < rows.length - 1 ? '1px solid var(--border)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "arka-meta"
  }, id), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-medium)',
      fontSize: 'var(--text-base)'
    }
  }, t), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-secondary)'
    }
  }, loc), /*#__PURE__*/React.createElement(StatusTag, {
    status: tone
  }, st))))));
}
function CtaSection({
  onCta
}) {
  return /*#__PURE__*/React.createElement(SectionShell, {
    ground: "dark",
    rhythm: "open",
    seam: true,
    grid: true,
    width: "text",
    innerStyle: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(SectionIntro, {
    align: "center",
    title: "Setiap proyek dimulai dari keputusan yang tepat.",
    lede: "Jika Anda sedang merencanakan pembangunan, renovasi, atau pengelolaan fasilitas, mari mulai dengan sebuah percakapan.",
    meta: /*#__PURE__*/React.createElement("p", {
      style: {
        marginInline: 'auto'
      }
    }, "Kami akan membantu Anda memahami langkah yang perlu dipersiapkan agar proyek berjalan lebih terarah, transparan, dan terkendali.")
  }), /*#__PURE__*/React.createElement("div", {
    className: "arka-cta-row",
    style: {
      marginTop: 'var(--rhythm-block)',
      display: 'flex',
      gap: 'var(--space-5)',
      justifyContent: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    onClick: onCta
  }, "Jadwalkan diskusi proyek"), /*#__PURE__*/React.createElement(Button, {
    variant: "inverse",
    size: "lg",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "message-circle",
      size: 18
    })
  }, "Hubungi kami via WhatsApp")));
}
Object.assign(window, {
  ProblemSection,
  MethodSection,
  ProcessSection,
  ServicesSection,
  RegionSection,
  CtaSection
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Sections.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconTile = __ds_scope.IconTile;

__ds_ns.Label = __ds_scope.Label;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.DataTable = __ds_scope.DataTable;

__ds_ns.ProgressMeter = __ds_scope.ProgressMeter;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.SectionIntro = __ds_scope.SectionIntro;

__ds_ns.SectionShell = __ds_scope.SectionShell;

__ds_ns.ImageSlot = __ds_scope.ImageSlot;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.Header = __ds_scope.Header;

__ds_ns.MobileNav = __ds_scope.MobileNav;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Callout = __ds_scope.Callout;

__ds_ns.StatusTag = __ds_scope.StatusTag;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.FeatureItem = __ds_scope.FeatureItem;

__ds_ns.ProcessStep = __ds_scope.ProcessStep;

__ds_ns.RuledGrid = __ds_scope.RuledGrid;

__ds_ns.StatBlock = __ds_scope.StatBlock;

})();
