import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ThemeProvider, createTheme, CssBaseline, AppBar, Toolbar, Box, Container, Typography, Tabs, Tab,
  Card, CardContent, Chip, Stack, TextField, MenuItem, InputAdornment, Table, TableHead,
  TableBody, TableRow, TableCell, TableContainer, Tooltip, List, ListItem, ListItemIcon, ListItemText,
  Alert, Divider, useMediaQuery, ToggleButton, ToggleButtonGroup, Paper,
} from '@mui/material';
import Grid from '@mui/material/Grid2';
import SearchIcon from '@mui/icons-material/Search';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import ScheduleIcon from '@mui/icons-material/Schedule';
import ForwardIcon from '@mui/icons-material/Forward';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import DownloadIcon from '@mui/icons-material/Download';
import { Button } from '@mui/material';
import { tickets, fixed, variable, timeline, buys, inventario, calendario, periodo, fontes, prestadores, acionar, acessos, contratos, contatos } from './data.js';
import { Link } from '@mui/material';

const GREEN = '#285F48', GOLD = '#C09E57';
const theme = createTheme({
  palette: {
    primary: { main: GREEN }, secondary: { main: GOLD },
    background: { default: '#f6f7f5', paper: '#fff' },
    text: { primary: '#1d2a24', secondary: '#5b6862' },
    success: { main: '#2e7d4f' }, warning: { main: '#9a6a00' }, error: { main: '#b3261e' }, info: { main: '#3b5b8a' },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: 'system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif',
    h5: { fontWeight: 750 }, h6: { fontWeight: 700 }, subtitle2: { fontWeight: 700 },
  },
  components: {
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiPaper: { defaultProps: { variant: 'outlined' } },
    MuiChip: { styleOverrides: { root: { fontWeight: 650 } } },
    MuiTableCell: { styleOverrides: { head: { fontSize: 12, textTransform: 'uppercase', letterSpacing: '.04em', color: '#7b8781', fontWeight: 700 } } },
    MuiTab: { styleOverrides: { root: { textTransform: 'none', fontWeight: 650, fontSize: 15 } } },
  },
});

const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const STATUS = {
  ok: { label: 'Resolvido', color: 'success', icon: <CheckCircleIcon fontSize="small" /> },
  parcial: { label: 'Parcial / em observação', color: 'warning', icon: <ScheduleIcon fontSize="small" /> },
  aberto: { label: 'Em aberto', color: 'error', icon: <ErrorIcon fontSize="small" /> },
  enc: { label: 'Encaminhado', color: 'info', icon: <ForwardIcon fontSize="small" /> },
  sem: { label: 'Sem desfecho registrado', color: 'default', icon: <HelpOutlineIcon fontSize="small" /> },
};
const UNITS = ['Todas', 'Imboassica', 'Cabiúnas', 'Linhares', 'Guanambi', 'Geral'];
const NI = () => <Typography component="span" variant="body2" color="text.secondary" fontStyle="italic">não informado</Typography>;
const Money = ({ v, empty }) => (v === null ? (empty ? <Typography component="span" variant="body2" color="text.secondary" fontStyle="italic">{empty}</Typography> : <NI />) : brl(v));

function Section({ title, sub, children }) {
  return (
    <Box sx={{ py: 3 }}>
      <Typography variant="h5" color="primary" gutterBottom={!sub}>{title}</Typography>
      {sub && <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{sub}</Typography>}
      {children}
    </Box>
  );
}

function Kpi({ label, value, note, accent }) {
  return (
    <Card sx={{ height: '100%', borderTop: accent ? `4px solid ${GOLD}` : undefined }}>
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        <Typography variant="caption" color="text.secondary" fontWeight={650}>{label}</Typography>
        <Typography sx={{ fontSize: { xs: 22, sm: 28 }, fontWeight: 750, fontVariantNumeric: 'tabular-nums', lineHeight: 1.2, my: .5 }}>{value}</Typography>
        <Typography variant="caption" color="text.secondary">{note}</Typography>
      </CardContent>
    </Card>
  );
}

function StatusChip({ s }) {
  const st = STATUS[s];
  return <Chip size="small" icon={st.icon} label={st.label} color={st.color} variant={s === 'sem' ? 'outlined' : 'filled'} sx={s === 'ok' || s === 'aberto' || s === 'parcial' || s === 'enc' ? { color: '#fff' } : {}} />;
}

/* ---------- Resumo ---------- */
function Resumo({ goTo }) {
  const total = tickets.length;
  const counts = Object.keys(STATUS).map((k) => [k, tickets.filter((t) => t.s === k).length]);
  const fixedTotal = fixed.reduce((a, b) => a + b.v, 0);
  const ok = tickets.filter((t) => t.s === 'ok').length;
  const byUnit = UNITS.slice(1).map((u) => [u, tickets.filter((t) => t.u.includes(u)).length]);
  const maxU = Math.max(...byUnit.map((x) => x[1]));
  return (
    <>
      <Grid container spacing={1.5} sx={{ mt: 1 }}>
        <Grid size={{ xs: 6, md: 2.4 }}><Kpi label="Chamados no período" value={total} note={`${periodo.inicio.slice(0, 5)} a ${periodo.fim.slice(0, 5)}`} /></Grid>
        <Grid size={{ xs: 6, md: 2.4 }}><Kpi label="Resolvidos" value={ok} note={`${Math.round((ok / total) * 100)}% do total`} /></Grid>
        <Grid size={{ xs: 6, md: 2.4 }}><Kpi label="Pendentes" value={total - ok} note="abertos, parciais ou sem desfecho" /></Grid>
        <Grid size={{ xs: 6, md: 2.4 }}><Kpi label="Atrasos de pagamento" value={timeline.length} note="serviços parados ou ameaçados" /></Grid>
        <Grid size={{ xs: 12, md: 2.4 }}><Kpi accent label="Custo fixo mensal conhecido" value={brl(fixedTotal)} note="sem Giga+, Google e Elgin de Imboassica" /></Grid>
      </Grid>

      <Grid container spacing={2} sx={{ mt: 1 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%' }}><CardContent>
            <Typography variant="subtitle2" gutterBottom>Chamados por status</Typography>
            <Stack spacing={1.2} sx={{ mt: 1.5 }}>
              {counts.filter((c) => c[1] > 0).map(([k, n]) => (
                <Stack key={k} direction="row" alignItems="center" justifyContent="space-between">
                  <StatusChip s={k} />
                  <Typography fontWeight={700} sx={{ fontVariantNumeric: 'tabular-nums' }}>{n}</Typography>
                </Stack>
              ))}
            </Stack>
          </CardContent></Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%' }}><CardContent>
            <Typography variant="subtitle2" gutterBottom>Chamados por unidade</Typography>
            <Typography variant="caption" color="text.secondary">Chamados que envolvem duas unidades contam nas duas.</Typography>
            <Stack spacing={1.3} sx={{ mt: 1.5 }}>
              {byUnit.map(([u, n]) => <Bar key={u} label={u} value={n} max={maxU} fmt={(v) => v} tip={`${u}: ${n} chamados`} />)}
            </Stack>
          </CardContent></Card>
        </Grid>
      </Grid>

      <Alert severity="warning" icon={<WarningAmberIcon />} sx={{ mt: 2, cursor: 'pointer' }} onClick={() => goTo(5)}>
        <b>Atraso de pagamento foi o principal problema do período:</b> foram {timeline.length} ocorrências, que pararam totens, internet, XMENU e e-mails. Toque para ver a linha do tempo.
      </Alert>
    </>
  );
}

function Bar({ label, value, max, fmt, tip, labelWidth = 104 }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: `${labelWidth}px 1fr auto`, alignItems: 'center', gap: 1.25 }}>
      <Typography variant="body2" fontWeight={600} noWrap title={label}>{label}</Typography>
      <Box sx={{ height: 14, bgcolor: '#eef1ef', borderRadius: '4px' }}>
        <Tooltip title={tip} arrow placement="top">
          <Box sx={{ height: '100%', width: `${(value / max) * 100}%`, minWidth: 2, bgcolor: 'primary.main', borderRadius: '0 4px 4px 0' }} />
        </Tooltip>
      </Box>
      <Typography variant="body2" fontWeight={700} sx={{ fontVariantNumeric: 'tabular-nums', textAlign: 'right' }}>{fmt(value)}</Typography>
    </Box>
  );
}

/* ---------- Chamados ---------- */
function Chamados() {
  const [unit, setUnit] = useState('Todas');
  const [st, setSt] = useState('');
  const [cat, setCat] = useState('');
  const [q, setQ] = useState('');
  const cats = useMemo(() => [...new Set(tickets.map((t) => t.c))].sort(), []);
  const list = tickets.map((t, i) => ({ ...t, n: i + 1 })).filter((t) =>
    (unit === 'Todas' || t.u.includes(unit)) && (!st || t.s === st) && (!cat || t.c === cat) &&
    (!q || `${t.t} ${t.x} ${t.r}`.toLowerCase().includes(q.toLowerCase())));
  return (
    <Section title="Chamados" sub="Cada chamado aparece uma vez, mesmo quando foi tratado em mais de uma conversa.">
      <Box sx={{ overflowX: 'auto', pb: 1 }}>
        <ToggleButtonGroup exclusive size="small" color="primary" value={unit} onChange={(e, v) => v && setUnit(v)}>
          {UNITS.map((u) => <ToggleButton key={u} value={u} sx={{ textTransform: 'none', fontWeight: 650, px: 1.6 }}>{u}</ToggleButton>)}
        </ToggleButtonGroup>
      </Box>
      <Grid container spacing={1.5} sx={{ my: 1 }}>
        <Grid size={{ xs: 6, md: 3 }}>
          <TextField select fullWidth size="small" label="Status" value={st} onChange={(e) => setSt(e.target.value)}>
            <MenuItem value="">Todos</MenuItem>
            {Object.entries(STATUS).map(([k, v]) => <MenuItem key={k} value={k}>{v.label}</MenuItem>)}
          </TextField>
        </Grid>
        <Grid size={{ xs: 6, md: 3 }}>
          <TextField select fullWidth size="small" label="Categoria" value={cat} onChange={(e) => setCat(e.target.value)}>
            <MenuItem value="">Todas</MenuItem>
            {cats.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
          </TextField>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField fullWidth size="small" placeholder="Buscar chamado…" value={q} onChange={(e) => setQ(e.target.value)}
            slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }} />
        </Grid>
      </Grid>
      <Typography variant="caption" color="text.secondary">{list.length} de {tickets.length} chamados</Typography>
      <Stack spacing={1.2} sx={{ mt: 1 }}>
        {list.map((t) => (
          <Card key={t.n}>
            <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
              <Grid container spacing={1}>
                <Grid size={{ xs: 12, md: 1.6 }}>
                  <Stack direction={{ xs: 'row', md: 'column' }} spacing={{ xs: 1, md: 0 }}>
                    <Typography variant="caption" fontWeight={700} color="text.secondary">#{String(t.n).padStart(2, '0')}</Typography>
                    <Typography variant="caption" color="text.secondary">{t.d}</Typography>
                  </Stack>
                </Grid>
                <Grid size={{ xs: 12, md: 7.4 }}>
                  <Stack direction="row" spacing={.75} sx={{ mb: .75, flexWrap: 'wrap', rowGap: .75 }}>
                    <Chip size="small" label={t.u} sx={{ bgcolor: '#e8f0ec', color: GREEN }} />
                    <Chip size="small" label={t.c} sx={{ bgcolor: '#f6efe0', color: '#7a5f22' }} />
                  </Stack>
                  <Typography fontWeight={700}>{t.t}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: .5 }}>{t.x}</Typography>
                </Grid>
                <Grid size={{ xs: 12, md: 3 }}>
                  <StatusChip s={t.s} />
                  <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: .75 }}>Responsável: {t.r}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        ))}
        {!list.length && <Typography color="text.secondary">Nenhum chamado com esses filtros.</Typography>}
      </Stack>
    </Section>
  );
}

/* ---------- Custos ---------- */
function Custos() {
  const total = fixed.reduce((a, b) => a + b.v, 0);
  const bySupplier = Object.entries(fixed.reduce((a, f) => ({ ...a, [f.f]: (a[f.f] || 0) + f.v }), {})).sort((a, b) => b[1] - a[1]);
  const max = bySupplier[0][1];
  return (
    <Section title="Custos" sub="Custos recorrentes e gastos avulsos do período.">
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ height: '100%' }}><CardContent>
            <Typography variant="subtitle2">Custo fixo mensal por fornecedor</Typography>
            <Typography variant="caption" color="text.secondary">Giga+ (mensalidade), Elgin de Imboassica e Google Workspace ficam de fora porque os valores não foram informados. O suporte de TI (encerrado em 30/11) também não entra.</Typography>
            <Stack spacing={1.5} sx={{ mt: 2 }}>
              {bySupplier.map(([f, v]) => (
                <Bar key={f} label={f} value={v} max={max} fmt={brl} labelWidth={124}
                  tip={fixed.filter((x) => x.f === f).map((x) => `${x.u}: ${brl(x.v)}`).join(' · ')} />
              ))}
            </Stack>
            <Divider sx={{ my: 2 }} />
            <Stack direction="row" justifyContent="space-between"><Typography fontWeight={700}>Total mensal</Typography><Typography fontWeight={750}>{brl(total)}</Typography></Stack>
            <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="text.secondary">Projeção para 12 meses</Typography><Typography variant="body2">{brl(total * 12)}</Typography></Stack>
          </CardContent></Card>
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card><CardContent>
            <Typography variant="subtitle2" gutterBottom>Contratos recorrentes por unidade</Typography>
            <ResponsiveRows rows={fixed} cols={[
              { k: 'u', h: 'Unidade' },
              { k: 'f', h: 'Fornecedor / item', main: true, render: (r) => <>{r.f}<Typography variant="caption" color="text.secondary" display="block">{r.i}</Typography></> },
              { k: 'venc', h: 'Venc.', nowrap: true },
              { k: 'v', h: 'Mensal', right: true, render: (r) => brl(r.v) },
            ]} />
            <Stack direction="row" justifyContent="space-between" sx={{ bgcolor: '#e8f0ec', px: 2, py: 1.25, mt: 1, borderRadius: 2 }}>
              <Typography fontWeight={700} variant="body2">Total mensal conhecido</Typography><Typography fontWeight={750} variant="body2">{brl(total)}</Typography>
            </Stack>
          </CardContent></Card>
        </Grid>
      </Grid>
      <Card sx={{ mt: 2 }}><CardContent>
        <Typography variant="subtitle2" gutterBottom>Pagamentos e gastos avulsos do período</Typography>
        <ResponsiveRows rows={variable} cols={[
          { k: 'd', h: 'Data', nowrap: true }, { k: 'u', h: 'Unidade' }, { k: 'i', h: 'Item', main: true }, { k: 's', h: 'Situação' },
          { k: 'v', h: 'Valor', right: true, render: (r) => <Money v={r.v} /> },
        ]} />
      </CardContent></Card>
      <Card sx={{ mt: 2 }}><CardContent>
        <Typography variant="subtitle2" gutterBottom>Levantamento de equipamentos (11/11)</Typography>
        <ResponsiveRows rows={inventario} cols={[{ k: 'u', h: 'Unidade' }, { k: 'i', h: 'Equipamento', main: true }, { k: 'q', h: 'Qtd.', right: true }]} />
      </CardContent></Card>
    </Section>
  );
}

// tabela no desktop, lista no celular
function ResponsiveRows({ rows, cols }) {
  const mobile = useMediaQuery('(max-width:700px)');
  const val = (c, r) => (c.render ? c.render(r) : r[c.k]);
  if (mobile) {
    const main = cols.find((c) => c.main);
    const right = cols.find((c) => c.right);
    const rest = cols.filter((c) => c !== main && c !== right);
    return (
      <Stack divider={<Divider />} spacing={1.25}>
        {rows.map((r, i) => (
          <Box key={i}>
            <Stack direction="row" justifyContent="space-between" spacing={2}>
              <Typography variant="body2" fontWeight={650}>{val(main, r)}</Typography>
              {right && <Typography variant="body2" fontWeight={700} sx={{ whiteSpace: 'nowrap' }}>{val(right, r)}</Typography>}
            </Stack>
            <Typography variant="caption" color="text.secondary">{rest.map((c) => val(c, r)).filter((x) => typeof x === 'string' && x).join(' · ')}</Typography>
          </Box>
        ))}
      </Stack>
    );
  }
  return (
    <TableContainer>
      <Table size="small">
        <TableHead><TableRow>{cols.map((c) => <TableCell key={c.k} align={c.right ? 'right' : 'left'}>{c.h}</TableCell>)}</TableRow></TableHead>
        <TableBody>
          {rows.map((r, i) => (
            <TableRow key={i} hover>
              {cols.map((c) => <TableCell key={c.k} align={c.right ? 'right' : 'left'} sx={{ whiteSpace: c.nowrap || c.right ? 'nowrap' : 'normal', fontVariantNumeric: 'tabular-nums' }}>{val(c, r)}</TableCell>)}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

/* ---------- Atrasos ---------- */
function Atrasos() {
  return (
    <Section title="Atrasos de pagamento e impacto na operação" sub="Ocorrências em que um pagamento atrasado parou ou ameaçou parar algum serviço.">
      <Paper sx={{ p: { xs: 1, sm: 2 } }}>
        <List disablePadding>
          {timeline.map((x, i) => (
            <ListItem key={i} alignItems="flex-start" divider={i < timeline.length - 1}>
              <ListItemIcon sx={{ minWidth: 36, mt: .5 }}>{x.ok ? <CheckCircleIcon color="success" /> : <ErrorIcon color="error" />}</ListItemIcon>
              <ListItemText
                primary={<Typography variant="caption" fontWeight={700} color="text.secondary">{x.d} · {x.ok ? 'normalizado' : 'pendente'}</Typography>}
                secondary={<Typography variant="body2" color="text.primary">{x.t}</Typography>} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Section>
  );
}

/* ---------- Compras ---------- */
function Compras() {
  return (
    <Section title="Compras e decisões pendentes" sub="Itens já solicitados ou recomendados, esperando aprovação ou compra.">
      <Card><CardContent>
        <ResponsiveRows rows={buys} cols={[{ k: 'u', h: 'Unidade' }, { k: 'i', h: 'Item', main: true }, { k: 'st', h: 'Situação' },
          { k: 'v', h: 'Valor', right: true, render: (r) => <Money v={r.v} empty="a orçar" /> }]} />
      </CardContent></Card>
    </Section>
  );
}

/* ---------- Atenção ---------- */
function Atencao() {
  const pontos = [
    ['Pagamento é o principal problema do período.', `Foram ${timeline.length} ocorrências de atraso, que pararam totens 2 vezes, internet 2 vezes, as licenças do XMENU e os e-mails. Sugestão: provisionar os vencimentos do calendário ao lado.`],
    ['Boletos chegam só no e-mail do financeiro.', 'A TI não fica sabendo se foram pagos. Sugestão: copiar a TI ou registrar os comprovantes numa planilha compartilhada.'],
    ['Agenda com a Petrobras e as unidades.', 'Houve 2 visitas perdidas da Echo (05/10 e 15/10), que geram custo. Toda visita precisa de liberação, responsável no local e janela de horário (9h–11h ou depois das 14h).'],
    ['Impressoras locadas da Prisma em Cabiúnas.', 'Param com frequência e afetam o scanner das listas de presença, que é necessário para receber dos clientes.'],
    ['Avaliação de clientes em Imboassica e Cabiúnas.', 'Está fora do padrão do contrato (painel com 4 opções; o contrato pede 5).'],
  ];
  return (
    <Section title="Pontos de atenção">
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card sx={{ height: '100%' }}><CardContent>
            <Typography variant="subtitle2" gutterBottom>Para a gestão</Typography>
            <List disablePadding>
              {pontos.map(([t, d], i) => (
                <ListItem key={i} disableGutters alignItems="flex-start">
                  <ListItemIcon sx={{ minWidth: 32, mt: .4 }}><WarningAmberIcon color="secondary" fontSize="small" /></ListItemIcon>
                  <ListItemText primary={<Typography variant="body2" fontWeight={700}>{t}</Typography>} secondary={d} />
                </ListItem>
              ))}
            </List>
          </CardContent></Card>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ height: '100%' }}><CardContent>
            <Typography variant="subtitle2" gutterBottom>Calendário de vencimentos conhecidos</Typography>
            <Table size="small">
              <TableHead><TableRow><TableCell>Dia</TableCell><TableCell>Conta</TableCell><TableCell align="right">Valor</TableCell></TableRow></TableHead>
              <TableBody>
                {calendario.map((c, i) => (
                  <TableRow key={i}><TableCell>{c.dia}</TableCell><TableCell>{c.conta}</TableCell><TableCell align="right" sx={{ whiteSpace: 'nowrap' }}><Money v={c.v} /></TableCell></TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent></Card>
        </Grid>
      </Grid>
    </Section>
  );
}

/* ---------- Contatos ---------- */
const digits = (v) => v.replace(/\D/g, '');
const hrefOf = (c) => c.tipo === 'wa' ? `https://wa.me/${digits(c.v)}` : c.tipo === 'tel' ? `tel:+${digits(c.v)}` : c.tipo === 'email' ? `mailto:${c.v}` : c.tipo === 'url' ? c.v : null;
const showOf = (c) => c.tipo === 'url' ? c.v.replace(/^https?:\/\//, '').replace(/\/$/, '') : c.v;
const contatoTexto = (k) => (contatos[k] || []).map((c) => `${c.l}: ${c.v}`).join(' | ');
function ContactList({ k, dense }) {
  const list = contatos[k] || [];
  if (!list.length) return <Typography variant="caption" color="text.secondary">—</Typography>;
  return (
    <Stack spacing={dense ? .4 : .6}>
      {list.map((c, i) => {
        const h = hrefOf(c);
        return (
          <Box key={i} sx={{ lineHeight: 1.3 }}>
            <Typography variant="caption" color="text.secondary" display="block">{c.l}</Typography>
            {h ? <Link href={h} target={c.tipo === 'url' || c.tipo === 'wa' ? '_blank' : undefined} rel="noopener" variant="body2" fontWeight={650} underline="hover" sx={{ wordBreak: 'break-word' }}>{showOf(c)}</Link>
               : <Typography variant="body2" fontWeight={c.tipo === 'txt' && /\d/.test(c.v) ? 650 : 400}>{c.v}</Typography>}
          </Box>
        );
      })}
    </Stack>
  );
}

/* ---------- Contratos e pagamentos ---------- */
const pend = (t) => /a confirmar|não informado|não levantad/i.test(t);
const Val = ({ t, b }) => <Typography variant="body2" component="span" fontWeight={b ? 700 : 400} color={pend(t) ? 'text.secondary' : 'text.primary'} fontStyle={pend(t) ? 'italic' : 'normal'}>{t}</Typography>;
function Contratos() {
  const mobile = useMediaQuery('(max-width:900px)');
  return (
    <Section title="Contratos e pagamentos" sub="Fornecedor, objeto, tipo de contrato, vigência, valor, vencimento, situação dos pagamentos e contato.">
      <Alert severity="info" variant="outlined" sx={{ mb: 2, bgcolor: '#fff' }}>
        Os itens marcados como <i>a confirmar</i> são de contratos assinados antes da TI atual. Os documentos estão com o jurídico da Bem Nutri e não foram repassados à TI. Na gestão atual da TI só o contrato de infraestrutura da Echo foi fechado.
      </Alert>
      {mobile ? (
        <Stack spacing={1.25}>
          {contratos.map((c, i) => (
            <Card key={i}><CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
              <Typography fontWeight={750}>{c.f}</Typography>
              <Typography variant="body2" color="text.secondary">{c.o}</Typography>
              <Divider sx={{ my: 1 }} />
              <Box sx={{ display: 'grid', gridTemplateColumns: '92px 1fr', columnGap: 1.5, rowGap: .6 }}>
                {[['Unidades', c.u], ['Contrato', c.tipo], ['Vigência', c.vig], ['Valor', c.v, true], ['Vencimento', c.venc], ['Último pgto.', c.ult], ['Em aberto', c.ab]].map(([l, t, b]) => (
                  <React.Fragment key={l}><Typography variant="caption" color="text.secondary" sx={{ pt: .2 }}>{l}</Typography><Val t={t} b={b} /></React.Fragment>
                ))}
              </Box>
              <Divider sx={{ my: 1 }} />
              <Typography variant="caption" fontWeight={700} color="text.secondary">CONTATO</Typography>
              <Box sx={{ mt: .5 }}><ContactList k={c.k} dense /></Box>
            </CardContent></Card>
          ))}
        </Stack>
      ) : (
        <Card><TableContainer>
          <Table size="small">
            <TableHead><TableRow>
              {['Fornecedor / objeto', 'Contrato e vigência', 'Valor', 'Vencimento', 'Último pagamento', 'Em aberto / próximo', 'Contato'].map((h) => <TableCell key={h}>{h}</TableCell>)}
            </TableRow></TableHead>
            <TableBody>
              {contratos.map((c, i) => (
                <TableRow key={i} hover sx={{ verticalAlign: 'top' }}>
                  <TableCell sx={{ minWidth: 180 }}><Typography variant="body2" fontWeight={700}>{c.f}</Typography><Typography variant="caption" color="text.secondary" display="block">{c.o}</Typography><Typography variant="caption" fontWeight={650} display="block" sx={{ mt: .5 }}>{c.u}</Typography></TableCell>
                  <TableCell sx={{ minWidth: 160 }}><Val t={c.tipo} /><Typography variant="caption" display="block" color={pend(c.vig) ? 'text.secondary' : 'text.primary'} fontStyle={pend(c.vig) ? 'italic' : 'normal'}>{c.vig}</Typography></TableCell>
                  <TableCell sx={{ minWidth: 130 }}><Val t={c.v} b /></TableCell>
                  <TableCell><Val t={c.venc} /></TableCell>
                  <TableCell sx={{ minWidth: 150 }}><Val t={c.ult} /></TableCell>
                  <TableCell sx={{ minWidth: 170 }}><Val t={c.ab} /></TableCell>
                  <TableCell sx={{ minWidth: 170 }}><ContactList k={c.k} dense /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer></Card>
      )}
    </Section>
  );
}

/* ---------- Prestadores ---------- */
const TIPO_COR = { 'Sistema': ['#e8eef7', '#3b5b8a'], 'Sistema + Suporte': ['#e8eef7', '#3b5b8a'], 'Internet': ['#e8f0ec', GREEN], 'Pagamentos': ['#f6efe0', '#7a5f22'], 'Equipamento': ['#f1ecf6', '#5d4a7a'], 'Suporte': ['#fbe9e2', '#8a4a2f'], 'Infraestrutura': ['#eef1ef', '#4a5852'] };
function Prestadores() {
  const [tipo, setTipo] = useState('Todos');
  const tipos = ['Todos', ...new Set(prestadores.map((p) => p.tipo))];
  const list = prestadores.filter((p) => tipo === 'Todos' || p.tipo === tipo);
  return (
    <Section title="Prestadores de serviço" sub="Quem presta serviço para quê, em quais unidades, quanto custa e como é pago.">
      <Box sx={{ overflowX: 'auto', pb: 1, mb: 1 }}>
        <ToggleButtonGroup exclusive size="small" color="primary" value={tipo} onChange={(e, v) => v && setTipo(v)}>
          {tipos.map((t) => <ToggleButton key={t} value={t} sx={{ textTransform: 'none', fontWeight: 650, px: 1.6, whiteSpace: 'nowrap' }}>{t}</ToggleButton>)}
        </ToggleButtonGroup>
      </Box>
      <Grid container spacing={1.5}>
        {list.map((p) => {
          const [bg, fg] = TIPO_COR[p.tipo] || ['#eef1ef', '#4a5852'];
          const encerrado = /Encerrado|Desativado/.test(p.st);
          return (
            <Grid key={p.n} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Card sx={{ height: '100%', opacity: encerrado ? .8 : 1 }}>
                <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                  <Stack direction="row" spacing={.75} sx={{ mb: 1, flexWrap: 'wrap', rowGap: .75 }}>
                    <Chip size="small" label={p.tipo} sx={{ bgcolor: bg, color: fg }} />
                    <Chip size="small" variant="outlined" label={p.st} color={encerrado ? 'default' : /aberto|bloque|cortou|suspenso|defeito|Parcial/.test(p.st) ? 'warning' : 'success'} />
                  </Stack>
                  <Typography fontWeight={750} sx={{ fontSize: 17 }}>{p.n}</Typography>
                  {p.p !== '—' && <Typography variant="caption" color="text.secondary" display="block">{p.p}</Typography>}
                  <Typography variant="body2" sx={{ mt: 1 }}>{p.o}</Typography>
                  {p.nao && <Typography variant="body2" color="warning.main" sx={{ mt: .75 }}>{p.nao}</Typography>}
                  <Divider sx={{ my: 1.25 }} />
                  <Box sx={{ display: 'grid', gridTemplateColumns: 'auto 1fr', columnGap: 1.5, rowGap: .5 }}>
                    <Typography variant="caption" color="text.secondary">Unidades</Typography><Typography variant="caption" fontWeight={650}>{p.u}</Typography>
                    <Typography variant="caption" color="text.secondary">Custo</Typography><Typography variant="caption" fontWeight={650}>{p.custo}</Typography>
                    <Typography variant="caption" color="text.secondary">Pagamento</Typography><Typography variant="caption" fontWeight={650}>{p.pg}</Typography>
                  </Box>
                  <Divider sx={{ my: 1.25 }} />
                  <Typography variant="caption" fontWeight={700} color="text.secondary">CONTATO</Typography>
                  <Box sx={{ mt: .5 }}><ContactList k={p.k} dense /></Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Grid container spacing={2} sx={{ mt: 1 }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card sx={{ height: '100%' }}><CardContent>
            <Typography variant="subtitle2" gutterBottom>Deu problema? Quem acionar</Typography>
            <ResponsiveRows rows={acionar.map(([a, b]) => ({ a, b }))} cols={[{ k: 'a', h: 'Situação', main: true }, { k: 'b', h: 'Acionar' }]} />
          </CardContent></Card>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ height: '100%' }}><CardContent>
            <Typography variant="subtitle2">Acessos para transferir à administração</Typography>
            <Typography variant="caption" color="text.secondary">Hoje estão com a TI. As senhas não aparecem aqui e devem ser trocadas na transferência, já que algumas circularam pelo WhatsApp.</Typography>
            <List disablePadding sx={{ mt: 1 }}>
              {acessos.map(([a, b]) => (
                <ListItem key={a} disableGutters alignItems="flex-start" sx={{ py: .5 }}>
                  <ListItemIcon sx={{ minWidth: 30, mt: .3 }}><ForwardIcon color="primary" fontSize="small" /></ListItemIcon>
                  <ListItemText primary={<Typography variant="body2" fontWeight={700}>{a}</Typography>} secondary={b} />
                </ListItem>
              ))}
            </List>
          </CardContent></Card>
        </Grid>
      </Grid>
    </Section>
  );
}

/* ---------- Exportar XML ---------- */
const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const el = (tag, obj, ind) => `${ind}<${tag}>\n` + Object.entries(obj).map(([k, v]) => `${ind}  <${k}>${esc(v)}</${k}>`).join('\n') + `\n${ind}</${tag}>`;
const group = (tag, item, rows) => `  <${tag}>\n` + rows.map((r) => el(item, r, '    ')).join('\n') + `\n  </${tag}>`;
function baixarXML() {
  const stLabel = (k) => STATUS[k].label;
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<relatorioTI empresa="Bem Nutri" periodoInicio="${periodo.inicio}" periodoFim="${periodo.fim}" atualizadoEm="${periodo.atualizado}">`,
    group('contratos', 'contrato', contratos.map((c) => ({ fornecedor: c.f, objeto: c.o, unidades: c.u, tipoContrato: c.tipo, vigencia: c.vig, valor: c.v, vencimento: c.venc, ultimoPagamento: c.ult, emAberto: c.ab, contato: contatoTexto(c.k) }))),
    group('prestadores', 'prestador', prestadores.map((p) => ({ nome: p.n, contato: p.p, tipo: p.tipo, unidades: p.u, servico: p.o, naoCobre: p.nao, custo: p.custo, pagamento: p.pg, situacao: p.st, contato: contatoTexto(p.k) }))),
    group('chamados', 'chamado', tickets.map((t, i) => ({ numero: i + 1, data: t.d, unidade: t.u, categoria: t.c, titulo: t.t, descricao: t.x, responsavel: t.r, status: stLabel(t.s) }))),
    group('custosFixos', 'custo', fixed.map((f) => ({ unidade: f.u, fornecedor: f.f, item: f.i, valorMensal: f.v.toFixed(2), vencimento: f.venc }))),
    group('pagamentosAvulsos', 'pagamento', variable.map((v) => ({ data: v.d, unidade: v.u, item: v.i, valor: v.v === null ? '' : v.v.toFixed(2), situacao: v.s }))),
    group('atrasos', 'ocorrencia', timeline.map((x) => ({ data: x.d, descricao: x.t, situacao: x.ok ? 'normalizado' : 'pendente' }))),
    group('comprasPendentes', 'compra', buys.map((b) => ({ unidade: b.u, item: b.i, situacao: b.st, valor: b.v === null ? '' : b.v.toFixed(2) }))),
    group('vencimentos', 'vencimento', calendario.map((c) => ({ dia: c.dia, conta: c.conta, valor: c.v === null ? '' : c.v.toFixed(2) }))),
    group('quemAcionar', 'item', acionar.map(([a, b]) => ({ situacao: a, acionar: b }))),
    group('acessosATransferir', 'acesso', acessos.map(([a, b]) => ({ acesso: a, uso: b }))),
    group('equipamentos', 'equipamento', inventario.map((x) => ({ unidade: x.u, item: x.i, quantidade: x.q }))),
    '</relatorioTI>',
  ].join('\n');
  const url = URL.createObjectURL(new Blob([xml], { type: 'application/xml;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url; a.download = `relatorio-ti-bemnutri-${periodo.atualizado.split('/').reverse().join('-')}.xml`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function App() {
  const [tab, setTab] = useState(0);
  const go = (i) => { setTab(i); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const views = [<Resumo goTo={go} />, <Contratos />, <Prestadores />, <Chamados />, <Custos />, <Atrasos />, <Compras />, <Atencao />];
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ bgcolor: 'primary.main', color: '#fff', pt: 3, pb: 3 }}>
        <Container maxWidth="lg">
          <Typography variant="overline" sx={{ color: '#d9e6df', letterSpacing: '.08em' }}><Box component="b" sx={{ color: GOLD }}>BEM NUTRI</Box> · Tecnologia da Informação</Typography>
          <Typography sx={{ fontSize: { xs: 24, sm: 32 }, fontWeight: 750, lineHeight: 1.15, mt: .5 }}>Relatório de chamados e custos de TI</Typography>
          <Typography variant="body2" sx={{ color: '#d9e6df', mt: 1, maxWidth: 760 }}>
            Período de {periodo.inicio} a {periodo.fim}. Consolidado a partir das conversas de atendimento com fornecedores e unidades. Valores que só existiam em imagens ou anexos estão marcados como "não informado".
          </Typography>
          <Box sx={{ mt: 2, display: 'inline-flex', alignItems: 'center', gap: 1, bgcolor: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.25)', borderRadius: 2, px: 1.5, py: .75 }}>
            <Typography variant="body2" sx={{ color: '#fff' }}><b style={{ color: GOLD }}>Atenção:</b> o contrato de suporte de TI terminou em 30/11/2026. As abas <b>Contratos</b> e <b>Prestadores</b> mostram quem cuida de cada serviço e o que precisa ser pago.</Typography>
          </Box>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems={{ xs: 'stretch', sm: 'center' }} sx={{ mt: 1.5 }}>
            <Box sx={{ bgcolor: GOLD, color: '#1d2a24', borderRadius: 2, px: 1.5, py: .75 }}>
              <Typography variant="body2"><b>Este link fica disponível por 7 dias, até {periodo.expira}.</b> Baixe os dados para guardar uma cópia.</Typography>
            </Box>
            <Button variant="contained" onClick={baixarXML} startIcon={<DownloadIcon />}
              sx={{ bgcolor: '#fff', color: GREEN, fontWeight: 700, textTransform: 'none', whiteSpace: 'nowrap', '&:hover': { bgcolor: '#e8f0ec' } }}>
              Baixar tudo em XML
            </Button>
          </Stack>
        </Container>
      </Box>
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: '1px solid #e2e6e3' }}>
        <Container maxWidth="lg" disableGutters>
          <Tabs value={tab} onChange={(e, v) => go(v)} variant="scrollable" scrollButtons="auto" allowScrollButtonsMobile>
            {['Resumo', 'Contratos', 'Prestadores', 'Chamados', 'Custos', 'Atrasos', 'Compras', 'Atenção'].map((l) => <Tab key={l} label={l} />)}
          </Tabs>
        </Container>
      </AppBar>
      <Container maxWidth="lg" sx={{ pb: 5 }}>
        <Box sx={{ pt: tab === 0 ? 2 : 0 }}>{views[tab]}</Box>
        <Alert severity="info" variant="outlined" sx={{ mt: 3, bgcolor: '#fff' }}>
          <b>Fontes:</b> {fontes} Senhas e dados pessoais foram omitidos de propósito. Os contatos são os dos fornecedores, compartilhados nas conversas.
        </Alert>
        <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 2 }}>Relatório preparado pela TI · atualizado em {periodo.atualizado}</Typography>
      </Container>
    </ThemeProvider>
  );
}

createRoot(document.getElementById('root')).render(<App />);
