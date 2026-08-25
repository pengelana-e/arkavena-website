`Dialog` for a change approval or a contact form. One primary action in the footer.

```jsx
<Dialog open={o} label="PERSETUJUAN PERUBAHAN" title="Ganti material lantai lantai 2" onClose={close}
  footer={<><Button variant="secondary" size="sm">Tinjau nanti</Button><Button variant="primary" size="sm">Setujui</Button></>}>
  <p>Perubahan menambah Rp 24.500.000 pada paket finishing.</p>
</Dialog>
```

