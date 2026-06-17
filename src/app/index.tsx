import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

// ═══ INTERFACES E TIPAGENS ═══
interface LinhaTabela {
  id: string;
  valores: string[];
}

interface Reliquia {
  id: string;
  nome: string;
  tipo: string;
  passiva: string;
  ativa: string;
  lore: string;
}

// Lista estática de perícias do sistema baseado em D&D 5e
const LISTA_PERICIAS = [
  { nome: 'Atletismo', attr: 'for', color: '#c0392b' },
  { nome: 'Acrobacia', attr: 'des', color: '#2e7d4f' },
  { nome: 'Furtividade', attr: 'des', color: '#2e7d4f' },
  { nome: 'Prestidigitação', attr: 'des', color: '#2e7d4f' },
  { nome: 'Arcanismo', attr: 'int', color: '#2a6496' },
  { nome: 'História', attr: 'int', color: '#2a6496' },
  { nome: 'Investigação', attr: 'int', color: '#2a6496' },
  { nome: 'Natureza', attr: 'int', color: '#2a6496' },
  { nome: 'Religião', attr: 'int', color: '#2a6496' },
  { nome: 'Mitologia', attr: 'int', color: '#2a6496' },
  { nome: 'Lidar com Animais', attr: 'sab', color: '#c8952a' },
  { nome: 'Intuição', attr: 'sab', color: '#c8952a' },
  { nome: 'Medicina', attr: 'sab', color: '#c8952a' },
  { nome: 'Percepção', attr: 'sab', color: '#c8952a' },
  { nome: 'Sobrevivência', attr: 'sab', color: '#c8952a' },
  { nome: 'Atuação', attr: 'car', color: '#8e44ad' },
  { nome: 'Enganação', attr: 'car', color: '#8e44ad' },
  { nome: 'Intimidação', attr: 'car', color: '#8e44ad' },
  { nome: 'Persuasão', attr: 'car', color: '#8e44ad' },
];

export default function FichaSemideuses() {
  // ═══ ESTADOS: IDENTIDADE ═══
  const [nome, setNome] = useState('');
  const [filiacao, setFiliacao] = useState('');
  const [antecedente, setAntecedente] = useState('');
  const [caminhoDivino, setCaminhoDivino] = useState('');
  const [nivel, setNivel] = useState('1');
  const [bonusProf, setBonusProf] = useState('+2');
  const [dadoVida, setDadoVida] = useState('');
  const [velocidade, setVelocidade] = useState('6 metros');
  const [attrConj, setAttrConj] = useState('');
  const [modConj, setModConj] = useState('+0');

  // ═══ ESTADOS: COMBATE E RECURSOS ═══
  const [pvAtual, setPvAtual] = useState('');
  const [pvMax, setPvMax] = useState('');
  const [pvTemp, setPvTemp] = useState('');
  const [mpAtual, setMpAtual] = useState('');
  const [mpMax, setMpMax] = useState('');
  const [ca, setCa] = useState('');
  const [iniciativa, setIniciativa] = useState('');
  const [favorCurrent, setFavorCurrent] = useState(3);
  const [favorMax, setFavorMax] = useState(5);

  // ═══ ESTADOS: ATRIBUTOS E RESISTÊNCIAS ═══
  const [attrs, setAttrs] = useState<Record<string, string>>({
    for: '10', des: '10', con: '10', int: '10', sab: '10', car: '10'
  });
  const [saveChecks, setSaveChecks] = useState<Record<string, boolean>>({
    for: false, des: false, con: false, int: false, sab: false, car: false
  });
  const [saveMods, setSaveMods] = useState<Record<string, string>>({
    for: '+0', des: '+0', con: '+0', int: '+0', sab: '+0', car: '+0'
  });

  // ═══ ESTADOS: PROFICIÊNCIAS (CHECKBOXES) ═══
  const [skillProf, setSkillProf] = useState<Record<number, boolean>>({});
  const [skillSpec, setSkillSpec] = useState<Record<number, boolean>>({});

  // ═══ ESTADOS: TABELAS DINÂMICAS ═══
  const [ataques, setAtaques] = useState<LinhaTabela[]>([
    { id: '1', valores: ['', '', '', '', ''] },
    { id: '2', valores: ['', '', '', '', ''] }
  ]);
  const [talentos, setTalentos] = useState<LinhaTabela[]>([
    { id: '1', valores: ['', '', ''] },
    { id: '2', valores: ['', '', ''] }
  ]);
  const [skills, setSkills] = useState<LinhaTabela[]>([
    { id: '1', valores: ['', '', '', '', '', ''] },
    { id: '2', valores: ['', '', '', '', '', ''] }
  ]);
  const [habFiliacao, setHabFiliacao] = useState<LinhaTabela[]>([
    { id: '1', valores: ['', '', '', '', '', ''] }
  ]);
  const [caminhoDivinoHab, setCaminhoDivinoHab] = useState<LinhaTabela[]>([
    { id: '1', valores: ['', '', '', '', '', ''] }
  ]);
  const [equipamentos, setEquipamentos] = useState<LinhaTabela[]>([
    { id: '1', valores: ['', '', ''] }
  ]);
  const [dracmas, setDracmas] = useState('');

  // ═══ ESTADOS: RELÍQUIAS ═══
  const [reliquias, setReliquias] = useState<Reliquia[]>([]);

  // ═══ ESTADOS: TEXTOS LONGOS (PERSONALIDADE, HISTÓRIA, ETC.) ═══
  const [traco, setTraco] = useState('');
  const [ideal, setIdeal] = useState('');
  const [vinculo, setVinculo] = useState('');
  const [falha, setFalha] = useState('');
  const [profArmas, setProfArmas] = useState('');
  const [profArmaduras, setProfArmaduras] = useState('');
  const [profFerramentas, setProfFerramentas] = useState('');
  const [profIdiomas, setProfIdiomas] = useState('');
  const [antNome, setAntNome] = useState('');
  const [antTraco, setAntTraco] = useState('');
  const [antVinculo, setAntVinculo] = useState('');
  const [aparencia, setAparencia] = useState('');
  const [historia, setHistoria] = useState('');
  const [notas, setNotas] = useState('');
  const [caminhoNome, setCaminhoNome] = useState('');

  // ═══ LÓGICA MATEMÁTICA E CÁLCULOS AUTOMÁTICOS ═══
  const obterModificador = (valorStr: string) => {
    const valor = parseInt(valorStr, 10) || 10;
    const mod = Math.floor((valor - 10) / 2);
    return mod >= 0 ? `+${mod}` : `${mod}`;
  };

  const obterModificadorNumerico = (valorStr: string) => {
    return Math.floor(((parseInt(valorStr, 10) || 10) - 10) / 2);
  };

  // Barra de Vida Dinâmica
  const pAtual = parseInt(pvAtual, 10) || 0;
  const pMax = parseInt(pvMax, 10) || 1;
  const porcentagemPV = Math.max(0, Math.min(100, (pAtual / pMax) * 100));

  const obterCorBarraPV = () => {
    if (porcentagemPV > 60) return '#2e7d4f';
    if (porcentagemPV > 30) return '#c8952a';
    return '#c0392b';
  };

  // ═══ MANIPULADORES DE TABELAS DINÂMICAS ═══
  const adicionarLinha = (
    setLista: React.Dispatch<React.SetStateAction<LinhaTabela[]>>, 
    colunas: number
  ) => {
    const novaId = Math.random().toString(36).substring(2, 9);
    setLista(prev => [...prev, { id: novaId, valores: Array(colunas).fill('') }]);
  };

  const atualizarLinha = (
    setLista: React.Dispatch<React.SetStateAction<LinhaTabela[]>>, 
    id: string, 
    colIdx: number, 
    texto: string
  ) => {
    setLista(prev => prev.map(linha => {
      if (linha.id === id) {
        const novosValores = [...linha.valores];
        novosValores[colIdx] = texto;
        return { ...linha, valores: novosValores };
      }
      return linha;
    }));
  };

  const removerLinha = (setLista: React.Dispatch<React.SetStateAction<LinhaTabela[]>>, id: string) => {
    setLista(prev => prev.filter(linha => linha.id !== id));
  };

  const adicionarReliquia = () => {
    const novaId = Math.random().toString(36).substring(2, 9);
    setReliquias(prev => [...prev, { id: novaId, nome: '', tipo: '', passiva: '', ativa: '', lore: '' }]);
  };

  const atualizarReliquia = (id: string, campo: keyof Reliquia, texto: string) => {
    setReliquias(prev => prev.map(r => r.id === id ? { ...r, [campo]: texto } : r));
  };

  const limparFicha = () => {
    Alert.alert("Apagar Ficha", "Tem certeza que quer apagar todos os dados desta ficha?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Apagar Tudo", style: "destructive", onPress: () => {
          setNome(''); setFiliacao(''); setAntecedente(''); setCaminhoDivino('');
          setNivel('1'); setBonusProf('+2'); setDadoVida(''); setVelocidade('6 metros');
          setAttrConj(''); setModConj('+0'); setPvAtual(''); setPvMax(''); setPvTemp('');
          setMpAtual(''); setMpMax(''); setCa(''); setIniciativa(''); setFavorCurrent(3);
          setFavorMax(5); setDracmas(''); setTraco(''); setIdeal(''); setVinculo('');
          setFalha(''); setProfArmas(''); setProfArmaduras(''); setProfFerramentas('');
          setProfIdiomas(''); setAntNome(''); setAntTraco(''); setAntVinculo('');
          setAparencia(''); setHistoria(''); setNotas(''); setCaminhoNome('');
          setAttrs({ for: '10', des: '10', con: '10', int: '10', sab: '10', car: '10' });
          setSaveChecks({ for: false, des: false, con: false, int: false, sab: false, car: false });
          setSkillProf({}); setSkillSpec({}); setAtaques([]); setTalentos([]);
          setSkills([]); setHabFiliacao([]); setCaminhoDivinoHab([]); setEquipamentos([]);
          setReliquias([]);
        }
      }
    ]);
  };

  return (
    <View style={styles.wrapper}>
      {/* BARRA DE SALVAMENTO / TÍTULO */}
      <View style={styles.saveBar}>
        <View>
          <Text style={styles.saveBarSystem}>SEMIDEUSES RPG</Text>
          <Text style={styles.saveBarCharacter}>{nome.trim() || 'Ficha de Personagem'}</Text>
        </View>
        <TouchableOpacity style={styles.clearBtn} onPress={limparFicha}>
          <Text style={styles.clearBtnText}>🗑️ APAGAR</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        {/* CABEÇALHO */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>SEMIDEUSES RPG</Text>
          <Text style={styles.headerSubtitle}>FICHA DE PERSONAGEM</Text>
          <Text style={styles.headerCamp}>Acampamento Meio-Sangue</Text>
        </View>

        {/* 1. IDENTIDADE */}
        <View style={[styles.section, styles.borderSky]}>
          <Text style={styles.sectionTitle}>🏛️ Identidade</Text>
          <View style={styles.sectionBody}>
            <View style={styles.fieldRow}><Text style={styles.fieldLabel}>Nome</Text><TextInput style={styles.fieldValue} value={nome} onChangeText={setNome} placeholder="Nome do herói" /></View>
            <View style={styles.fieldRow}><Text style={styles.fieldLabel}>Filiação</Text><TextInput style={styles.fieldValue} value={filiacao} onChangeText={setFiliacao} placeholder="Filho(a) de..." /></View>
            <View style={styles.fieldRow}><Text style={styles.fieldLabel}>Antecedente</Text><TextInput style={styles.fieldValue} value={antecedente} onChangeText={setAntecedente} placeholder="Atleta, Criminoso..." /></View>
            <View style={styles.fieldRow}><Text style={styles.fieldLabel}>Caminho Divino</Text><TextInput style={styles.fieldValue} value={caminhoDivino} onChangeText={setCaminhoDivino} placeholder="Caminho escolhido no nível 3" /></View>
            
            <View style={styles.rowLayout}>
              <View style={[styles.fieldRow, { flex: 1 }]}><Text style={styles.fieldLabel}>Nível</Text><TextInput style={styles.fieldValueBold} value={nivel} onChangeText={setNivel} keyboardType="numeric" /></View>
              <View style={[styles.fieldRow, { flex: 1, marginLeft: 10 }]}><Text style={styles.fieldLabel}>Bônus de Prof.</Text><TextInput style={styles.fieldValueBold} value={bonusProf} onChangeText={setBonusProf} /></View>
            </View>

            <View style={styles.rowLayout}>
              <View style={[styles.fieldRow, { flex: 1 }]}><Text style={styles.fieldLabel}>Dado de Vida</Text><TextInput style={styles.fieldValue} value={dadoVida} onChangeText={setDadoVida} placeholder="d8, d10..." /></View>
              <View style={[styles.fieldRow, { flex: 1, marginLeft: 10 }]}><Text style={styles.fieldLabel}>Velocidade</Text><TextInput style={styles.fieldValue} value={velocidade} onChangeText={setVelocidade} /></View>
            </View>

            <View style={styles.rowLayout}>
              <View style={[styles.fieldRow, { flex: 1 }]}><Text style={styles.fieldLabel}>Atrib. Conjuração</Text><TextInput style={styles.fieldValue} value={attrConj} onChangeText={setAttrConj} placeholder="INT, SAB, CAR..." /></View>
              <View style={[styles.fieldRow, { flex: 1, marginLeft: 10 }]}><Text style={styles.fieldLabel}>Mod. Conjuração</Text><TextInput style={styles.fieldValueBold} value={modConj} onChangeText={setModConj} /></View>
            </View>
          </View>
        </View>

        {/* 2. COMBATE */}
        <View style={[styles.section, styles.borderRed]}>
          <Text style={styles.sectionTitle}>⚔️ Combate</Text>
          <View style={styles.sectionBody}>
            <Text style={[styles.resourceLabel, { color: '#c0392b' }]}>PONTOS DE VIDA (PV)</Text>
            <View style={styles.rowLayout}>
              <TextInput style={[styles.resourceInput, { backgroundColor: '#fde8e6' }]} keyboardType="numeric" value={pvAtual} onChangeText={setPvAtual} placeholder="Atual" />
              <Text style={styles.slash}>/</Text>
              <TextInput style={[styles.resourceInput, { backgroundColor: '#fdf0ef' }]} keyboardType="numeric" value={pvMax} onChangeText={setPvMax} placeholder="Máx" />
              <TextInput style={[styles.resourceInput, { marginLeft: 10, width: 60 }]} keyboardType="numeric" value={pvTemp} onChangeText={setPvTemp} placeholder="Temp" />
            </View>
            
            <View style={styles.pvBarTrack}>
              <View style={[styles.pvBarFill, { width: `${porcentagemPV}%`, backgroundColor: obterCorBarraPV() }]} />
            </View>

            <Text style={[styles.resourceLabel, { color: '#2a6496', marginTop: 12 }]}>PONTOS DE MANA (MP)</Text>
            <View style={styles.rowLayout}>
              <TextInput style={[styles.resourceInput, { backgroundColor: '#d6eaf8' }]} keyboardType="numeric" value={mpAtual} onChangeText={setMpAtual} placeholder="Atual" />
              <Text style={styles.slash}>/</Text>
              <TextInput style={[styles.resourceInput, { backgroundColor: '#eaf4fb' }]} keyboardType="numeric" value={mpMax} onChangeText={setMpMax} placeholder="Máx" />
            </View>

            <View style={[styles.rowLayout, { marginTop: 12 }]}>
              <View style={{ flex: 1 }}>
                <Text style={styles.miniLabel}>CLASSE DE ARMADURA</Text>
                <TextInput style={styles.combatBoxInput} value={ca} onChangeText={setCa} keyboardType="numeric" placeholder="—" />
              </View>
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.miniLabel}>INICIATIVA</Text>
                <TextInput style={styles.combatBoxInput} value={iniciativa} onChangeText={setIniciativa} placeholder="mod DES" />
              </View>
            </View>

            <Text style={[styles.miniLabel, { marginTop: 12, color: '#c8952a' }]}>⚡ FAVOR DIVINO</Text>
            <View style={styles.rowLayout}>
              {Array.from({ length: favorMax }).map((_, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.favorDot, i < favorCurrent && styles.favorDotFilled]}
                  onPress={() => setFavorCurrent(favorCurrent === i + 1 ? i : i + 1)}
                >
                  <Text style={{ fontSize: 10, color: '#fff' }}>{i < favorCurrent ? '⚡' : ''}</Text>
                </TouchableOpacity>
              ))}
              <Text style={styles.favorMaxLabel}>/ Máx</Text>
              <TextInput style={styles.favorMaxInput} value={String(favorMax)} onChangeText={v => setFavorMax(parseInt(v, 10) || 5)} keyboardType="numeric" />
            </View>
          </View>
        </View>

        {/* 3. ATRIBUTOS */}
        <View style={[styles.section, styles.borderSky]}>
          <Text style={styles.sectionTitle}>🎲 Atributos e Modificadores</Text>
          <View style={styles.gridContainer}>
            {Object.keys(attrs).map(attr => (
              <View key={attr} style={styles.attrBox}>
                <Text style={styles.attrBoxName}>{attr === 'for' ? 'FORÇA' : attr === 'des' ? 'DESTREZA' : attr === 'con' ? 'CONSTITUIÇÃO' : attr === 'int' ? 'INTELIGÊNCIA' : attr === 'sab' ? 'SABEDORIA' : 'CARISMA'}</Text>
                <TextInput
                  style={styles.attrBoxValue}
                  value={attrs[attr]}
                  onChangeText={v => setAttrs(prev => ({ ...prev, [attr]: v }))}
                  keyboardType="numeric"
                />
                <View style={styles.attrModWrap}>
                  <Text style={styles.attrModText}>{obterModificador(attrs[attr])}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* 4. TESTES DE RESISTÊNCIA */}
        <View style={[styles.section, styles.borderForest]}>
          <Text style={styles.sectionTitle}>🛡️ Testes de Resistência</Text>
          <View style={styles.sectionBody}>
            {Object.keys(attrs).map(attr => (
              <View key={attr} style={styles.saveRow}>
                <TouchableOpacity
                  style={[styles.checkBox, saveChecks[attr] && styles.checkBoxChecked]}
                  onPress={() => setSaveChecks(prev => ({ ...prev, [attr]: !prev[attr] }))}
                >
                  <Text style={styles.checkBoxText}>{saveChecks[attr] ? '✦' : ''}</Text>
                </TouchableOpacity>
                <Text style={styles.saveName}>{attr.toUpperCase()}</Text>
                <TextInput
                  style={styles.modInput}
                  value={saveMods[attr]}
                  onChangeText={v => setSaveMods(prev => ({ ...prev, [attr]: v }))}
                />
              </View>
            ))}
          </View>
        </View>

        {/* 5. PERÍCIAS */}
        <View style={[styles.section, styles.borderForest]}>
          <Text style={styles.sectionTitle}>📜 Perícias</Text>
          <View style={styles.sectionBody}>
            {LISTA_PERICIAS.map((skill, idx) => {
              const bMod = obterModificadorNumerico(attrs[skill.attr]);
              const bProf = parseInt(bonusProf.replace('+', ''), 10) || 2;
              let total = bMod;
              if (skillSpec[idx]) total += bProf * 2;
              else if (skillProf[idx]) total += bProf;

              return (
                <View key={idx} style={styles.skillRow}>
                  <TouchableOpacity
                    style={[styles.checkBox, skillProf[idx] && styles.checkBoxChecked]}
                    onPress={() => {
                      setSkillProf(p => ({ ...p, [idx]: !p[idx] }));
                      if (skillProf[idx]) setSkillSpec(s => ({ ...s, [idx]: false }));
                    }}
                  >
                    <Text style={styles.checkBoxText}>{skillProf[idx] ? '✦' : ''}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.checkBox, styles.checkBoxSpec, skillSpec[idx] && styles.checkBoxSpecChecked, { marginLeft: 4 }]}
                    onPress={() => {
                      setSkillSpec(s => ({ ...s, [idx]: !s[idx] }));
                      if (!skillSpec[idx]) setSkillProf(p => ({ ...p, [idx]: true }));
                    }}
                  >
                    <Text style={styles.checkBoxText}>{skillSpec[idx] ? '✦' : ''}</Text>
                  </TouchableOpacity>
                  <Text style={styles.skillName}>{skill.nome}</Text>
                  <Text style={[styles.skillAttr, { color: skill.color }]}>{skill.attr.toUpperCase()}</Text>
                  <Text style={styles.skillTotal}>{total >= 0 ? `+${total}` : total}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* 6. ATAQUES E ARMAS */}
        <View style={[styles.section, styles.borderRed]}>
          <Text style={styles.sectionTitle}>🗡️ Ataques e Armas</Text>
          <View style={styles.sectionBody}>
            {ataques.map((atq, i) => (
              <View key={atq.id} style={styles.cardItem}>
                <TextInput style={styles.cardInputBold} placeholder="Arma / Poder" value={atq.valores[0]} onChangeText={t => atualizarLinha(setAtaques, atq.id, 0, t)} />
                <View style={styles.rowLayout}>
                  <TextInput style={[styles.tableInput, { flex: 1 }]} placeholder="Bônus Atq" value={atq.valores[1]} onChangeText={t => atualizarLinha(setAtaques, atq.id, 1, t)} />
                  <TextInput style={[styles.tableInput, { flex: 1, marginLeft: 5 }]} placeholder="Dano" value={atq.valores[2]} onChangeText={t => atualizarLinha(setAtaques, atq.id, 2, t)} />
                  <TextInput style={[styles.tableInput, { flex: 1, marginLeft: 5 }]} placeholder="Tipo" value={atq.valores[3]} onChangeText={t => atualizarLinha(setAtaques, atq.id, 3, t)} />
                </View>
                <TextInput style={[styles.tableInput, { marginTop: 4 }]} placeholder="Propriedades / Notas" value={atq.valores[4]} onChangeText={t => atualizarLinha(setAtaques, atq.id, 4, t)} multiline />
                <TouchableOpacity style={styles.btnDeleteRow} onPress={() => removerLinha(setAtaques, atq.id)}><Text style={styles.btnDeleteRowText}>✕ Remover</Text></TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity style={styles.btnAddRow} onPress={() => adicionarLinha(setAtaques, 5)}><Text style={styles.btnAddRowText}>+ Adicionar Arma</Text></TouchableOpacity>
          </View>
        </View>

        {/* 7. TALENTOS */}
        <View style={[styles.section, styles.borderGold]}>
          <Text style={styles.sectionTitle}>✨ Talentos</Text>
          <View style={styles.sectionBody}>
            {talentos.map((tal, i) => (
              <View key={tal.id} style={styles.cardItem}>
                <View style={styles.rowLayout}>
                  <TextInput style={[styles.cardInputBold, { flex: 1 }]} placeholder="Talento" value={tal.valores[0]} onChangeText={t => atualizarLinha(setTalentos, tal.id, 0, t)} />
                  <TextInput style={[styles.tableInput, { width: 100, marginLeft: 5 }]} placeholder="Categoria" value={tal.valores[1]} onChangeText={t => atualizarLinha(setTalentos, tal.id, 1, t)} />
                </View>
                <TextInput style={[styles.textArea, { marginTop: 4 }]} placeholder="Descrição Completa do efeito..." value={tal.valores[2]} onChangeText={t => atualizarLinha(setTalentos, tal.id, 2, t)} multiline />
                <TouchableOpacity style={styles.btnDeleteRow} onPress={() => removerLinha(setTalentos, tal.id)}><Text style={styles.btnDeleteRowText}>✕ Remover</Text></TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity style={[styles.btnAddRow, { borderColor: '#c8952a' }]} onPress={() => adicionarLinha(setTalentos, 3)}><Text style={[styles.btnAddRowText, { color: '#c8952a' }]}>+ Adicionar Talento</Text></TouchableOpacity>
          </View>
        </View>

        {/* 8. SKILLS */}
        <View style={[styles.section, styles.borderSky]}>
          <Text style={styles.sectionTitle}>⚡ Skills</Text>
          <View style={styles.sectionBody}>
            {skills.map((sk, i) => (
              <View key={sk.id} style={styles.cardItem}>
                <TextInput style={styles.cardInputBold} placeholder="Nome da Skill" value={sk.valores[0]} onChangeText={t => atualizarLinha(setSkills, sk.id, 0, t)} />
                <View style={styles.rowLayout}>
                  <TextInput style={[styles.tableInput, { flex: 1.5 }]} placeholder="Tipo" value={sk.valores[1]} onChangeText={t => atualizarLinha(setSkills, sk.id, 1, t)} />
                  <TextInput style={[styles.tableInput, { flex: 0.8, marginLeft: 4, textAlign: 'center' }]} placeholder="Rank" value={sk.valores[2]} onChangeText={t => atualizarLinha(setSkills, sk.id, 2, t)} />
                  <TextInput style={[styles.tableInput, { flex: 0.8, marginLeft: 4, textAlign: 'center' }]} placeholder="MP" value={sk.valores[3]} onChangeText={t => atualizarLinha(setSkills, sk.id, 3, t)} />
                  <TextInput style={[styles.tableInput, { flex: 1.2, marginLeft: 4 }]} placeholder="Recarga" value={sk.valores[4]} onChangeText={t => atualizarLinha(setSkills, sk.id, 4, t)} />
                </View>
                <TextInput style={[styles.textArea, { marginTop: 4 }]} placeholder="Descrição Completa..." value={sk.valores[5]} onChangeText={t => atualizarLinha(setSkills, sk.id, 5, t)} multiline />
                <TouchableOpacity style={styles.btnDeleteRow} onPress={() => removerLinha(setSkills, sk.id)}><Text style={styles.btnDeleteRowText}>✕ Remover</Text></TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity style={styles.btnAddRow} onPress={() => adicionarLinha(setSkills, 6)}><Text style={styles.btnAddRowText}>+ Adicionar Skill</Text></TouchableOpacity>
          </View>
        </View>

        {/* 9. HABILIDADES DE FILIAÇÃO */}
        <View style={[styles.section, styles.borderSky]}>
          <Text style={styles.sectionTitle}>🏛️ Habilidades de Filiação</Text>
          <View style={styles.sectionBody}>
            {habFiliacao.map((hf, i) => (
              <View key={hf.id} style={styles.cardItem}>
                <TextInput style={styles.cardInputBold} placeholder="Nome da Habilidade" value={hf.valores[0]} onChangeText={t => atualizarLinha(setHabFiliacao, hf.id, 0, t)} />
                <View style={styles.rowLayout}>
                  <TextInput style={[styles.tableInput, { flex: 0.8, textAlign: 'center' }]} placeholder="Nível" value={hf.valores[1]} onChangeText={t => atualizarLinha(setHabFiliacao, hf.id, 1, t)} keyboardType="numeric" />
                  <TextInput style={[styles.tableInput, { flex: 0.8, marginLeft: 4, textAlign: 'center' }]} placeholder="Rank" value={hf.valores[2]} onChangeText={t => atualizarLinha(setHabFiliacao, hf.id, 2, t)} />
                  <TextInput style={[styles.tableInput, { flex: 0.8, marginLeft: 4, textAlign: 'center' }]} placeholder="MP" value={hf.valores[3]} onChangeText={t => atualizarLinha(setHabFiliacao, hf.id, 3, t)} />
                  <TextInput style={[styles.tableInput, { flex: 1.5, marginLeft: 4 }]} placeholder="Recarga" value={hf.valores[4]} onChangeText={t => atualizarLinha(setHabFiliacao, hf.id, 4, t)} />
                </View>
                <TextInput style={[styles.textArea, { marginTop: 4 }]} placeholder="Descrição Completa..." value={hf.valores[5]} onChangeText={t => atualizarLinha(setHabFiliacao, hf.id, 5, t)} multiline />
                <TouchableOpacity style={styles.btnDeleteRow} onPress={() => removerLinha(setHabFiliacao, hf.id)}><Text style={styles.btnDeleteRowText}>✕ Remover</Text></TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity style={styles.btnAddRow} onPress={() => adicionarLinha(setHabFiliacao, 6)}><Text style={styles.btnAddRowText}>+ Adicionar Habilidade</Text></TouchableOpacity>
          </View>
        </View>

        {/* 10. CAMINHO DIVINO */}
        <View style={[styles.section, styles.borderForest]}>
          <Text style={styles.sectionTitle}>🌿 Caminho Divino</Text>
          <View style={[styles.sectionBody, { backgroundColor: '#f5ede0', borderBottomWidth: 1, borderColor: '#ddd0bc' }]}>
            <View style={styles.fieldRow}><Text style={styles.fieldLabel}>Caminho</Text><TextInput style={styles.fieldValue} value={caminhoNome} onChangeText={setCaminhoNome} placeholder="Nome do Caminho Divino" /></View>
          </View>
          <View style={styles.sectionBody}>
            {caminhoDivinoHab.map((cd, i) => (
              <View key={cd.id} style={styles.cardItem}>
                <TextInput style={styles.cardInputBold} placeholder="Habilidade do Caminho" value={cd.valores[0]} onChangeText={t => atualizarLinha(setCaminhoDivinoHab, cd.id, 0, t)} />
                <View style={styles.rowLayout}>
                  <TextInput style={[styles.tableInput, { flex: 0.8, textAlign: 'center' }]} placeholder="Nível" value={cd.valores[1]} onChangeText={t => atualizarLinha(setCaminhoDivinoHab, cd.id, 1, t)} keyboardType="numeric" />
                  <TextInput style={[styles.tableInput, { flex: 0.8, marginLeft: 4, textAlign: 'center' }]} placeholder="Rank" value={cd.valores[2]} onChangeText={t => atualizarLinha(setCaminhoDivinoHab, cd.id, 2, t)} />
                  <TextInput style={[styles.tableInput, { flex: 0.8, marginLeft: 4, textAlign: 'center' }]} placeholder="MP" value={cd.valores[3]} onChangeText={t => atualizarLinha(setCaminhoDivinoHab, cd.id, 3, t)} />
                  <TextInput style={[styles.tableInput, { flex: 1.5, marginLeft: 4 }]} placeholder="Recarga" value={cd.valores[4]} onChangeText={t => atualizarLinha(setCaminhoDivinoHab, cd.id, 4, t)} />
                </View>
                <TextInput style={[styles.textArea, { marginTop: 4 }]} placeholder="Descrição Completa..." value={cd.valores[5]} onChangeText={t => atualizarLinha(setCaminhoDivinoHab, cd.id, 5, t)} multiline />
                <TouchableOpacity style={styles.btnDeleteRow} onPress={() => removerLinha(setCaminhoDivinoHab, cd.id)}><Text style={styles.btnDeleteRowText}>✕ Remover</Text></TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity style={[styles.btnAddRow, { borderColor: '#2e7d4f' }]} onPress={() => adicionarLinha(setCaminhoDivinoHab, 6)}><Text style={[styles.btnAddRowText, { color: '#2e7d4f' }]}>+ Adicionar Habilidade do Caminho</Text></TouchableOpacity>
          </View>
        </View>

        {/* 11. RELÍQUIAS E ITENS ESPECIAIS */}
        <View style={[styles.section, styles.borderGold]}>
          <Text style={styles.sectionTitle}>🏺 Relíquias e Itens Especiais</Text>
          <View style={styles.sectionBody}>
            {reliquias.map((rel) => (
              <View key={rel.id} style={styles.relicCard}>
                <View style={styles.rowLayout}>
                  <TextInput style={[styles.cardInputBold, { flex: 1 }]} placeholder="Nome da Relíquia" value={rel.nome} onChangeText={t => atualizarReliquia(rel.id, 'nome', t)} />
                  <TextInput style={[styles.tableInput, { width: 120, marginLeft: 5 }]} placeholder="Tipo (Arma, etc.)" value={rel.tipo} onChangeText={t => atualizarReliquia(rel.id, 'tipo', t)} />
                </View>
                <Text style={styles.relicFieldLabel}>🔮 Habilidade Passiva</Text>
                <TextInput style={styles.relicTextArea} placeholder="Propriedades e bônus permanentes..." value={rel.passiva} onChangeText={t => atualizarReliquia(rel.id, 'passiva', t)} multiline />
                <Text style={styles.relicFieldLabel}>⚡ Habilidade Ativa</Text>
                <TextInput style={styles.relicTextArea} placeholder="Ativação, custo e recarga..." value={rel.ativa} onChangeText={t => atualizarReliquia(rel.id, 'ativa', t)} multiline />
                <Text style={styles.relicFieldLabel}>📖 Lore / História</Text>
                <TextInput style={styles.relicTextArea} placeholder="Origem narrativa..." value={rel.lore} onChangeText={t => atualizarReliquia(rel.id, 'lore', t)} multiline />
                <TouchableOpacity style={styles.btnDeleteRow} onPress={() => setReliquias(prev => prev.filter(r => r.id !== rel.id))}><Text style={styles.btnDeleteRowText}>✕ Remover Relíquia</Text></TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity style={[styles.btnAddRow, { borderColor: '#c8952a' }]} onPress={adicionarReliquia}><Text style={[styles.btnAddRowText, { color: '#c8952a' }]}>+ Adicionar Relíquia</Text></TouchableOpacity>
          </View>
        </View>

        {/* 12. PROFICIÊNCIAS E IDIOMAS */}
        <View style={[styles.section, styles.borderForest]}>
          <Text style={styles.sectionTitle}>📖 Proficiências e Idiomas</Text>
          <View style={styles.sectionBody}>
            <Text style={styles.textAreaLabel}>⚔️ Armas</Text>
            <TextInput style={styles.textArea} value={profArmas} onChangeText={setProfArmas} placeholder="Armas simples, marciais..." multiline />
            <Text style={styles.textAreaLabel}>🛡️ Armaduras</Text>
            <TextInput style={styles.textArea} value={profArmaduras} onChangeText={setProfArmaduras} placeholder="Leves, médias, escudos..." multiline />
            <Text style={styles.textAreaLabel}>🔧 Ferramentas</Text>
            <TextInput style={styles.textArea} value={profFerramentas} onChangeText={setProfFerramentas} placeholder="Kit de ladrão, artesão..." multiline />
            <Text style={styles.textAreaLabel}>🗣️ Idiomas</Text>
            <TextInput style={styles.textArea} value={profIdiomas} onChangeText={setProfIdiomas} placeholder="Grego Antigo, Latim..." multiline />
          </View>
        </View>

        {/* 13. EQUIPAMENTO */}
        <View style={[styles.section, styles.borderGold]}>
          <Text style={styles.sectionTitle}>🎒 Equipamento</Text>
          <View style={styles.sectionBody}>
            {equipamentos.map((eq, i) => (
              <View key={eq.id} style={styles.cardItem}>
                <View style={styles.rowLayout}>
                  <TextInput style={[styles.cardInputBold, { flex: 2 }]} placeholder="Item" value={eq.valores[0]} onChangeText={t => atualizarLinha(setEquipamentos, eq.id, 0, t)} />
                  <TextInput style={[styles.tableInput, { flex: 0.5, marginLeft: 4, textAlign: 'center' }]} placeholder="Qtd" value={eq.valores[1]} onChangeText={t => atualizarLinha(setEquipamentos, eq.id, 1, t)} keyboardType="numeric" />
                </View>
                <TextInput style={[styles.tableInput, { marginTop: 4 }]} placeholder="Notas e propriedades do item..." value={eq.valores[2]} onChangeText={t => atualizarLinha(setEquipamentos, eq.id, 2, t)} multiline />
                <TouchableOpacity style={styles.btnDeleteRow} onPress={() => removerLinha(setEquipamentos, eq.id)}><Text style={styles.btnDeleteRowText}>✕ Remover</Text></TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity style={[styles.btnAddRow, { borderColor: '#c8952a' }]} onPress={() => adicionarLinha(setEquipamentos, 3)}><Text style={[styles.btnAddRowText, { color: '#c8952a' }]}>+ Adicionar Item</Text></TouchableOpacity>
            
            <View style={styles.dracmaFooter}>
              <Text style={styles.dracmaLabel}>⚡ Dracmas de Ouro</Text>
              <TextInput style={styles.dracmaInput} value={dracmas} onChangeText={setDracmas} keyboardType="numeric" placeholder="0" />
              <Text style={styles.dracmaUnit}>drc</Text>
            </View>
          </View>
        </View>

        {/* 14. PERSONALIDADE */}
        <View style={[styles.section, styles.borderSky]}>
          <Text style={styles.sectionTitle}>🧭 Personalidade</Text>
          <View style={styles.sectionBody}>
            <Text style={styles.textAreaLabel}>✦ Traço</Text>
            <TextInput style={styles.textArea} value={traco} onChangeText={setTraco} placeholder="Hábitos, maneirismos, impressões..." multiline />
            <Text style={styles.textAreaLabel}>⚖️ Ideal</Text>
            <TextInput style={styles.textArea} value={ideal} onChangeText={setIdeal} placeholder="Princípios que guiam suas decisões..." multiline />
            <Text style={styles.textAreaLabel}>🔗 Vínculo</Text>
            <TextInput style={styles.textArea} value={vinculo} onChangeText={setVinculo} placeholder="Quem ou o que você protege custe o que custar..." multiline />
            <Text style={styles.textAreaLabel}>⚠️ Falha</Text>
            <TextInput style={styles.textArea} value={falha} onChangeText={setFalha} placeholder="Fraquezas ou pontos cegos que usam contra você..." multiline />
          </View>
        </View>

        {/* 15. ANTECEDENTE DETALHADO */}
        <View style={[styles.section, styles.borderGold]}>
          <Text style={styles.sectionTitle}>📋 Antecedente</Text>
          <View style={styles.sectionBody}>
            <View style={styles.fieldRow}><Text style={styles.fieldLabel}>Antecedente</Text><TextInput style={styles.fieldValue} value={antNome} onChangeText={setAntNome} placeholder="Atleta, Criminoso, Sobrevivente..." /></View>
            <View style={styles.fieldRow}><Text style={styles.fieldLabel}>Traço do Antecedente</Text><TextInput style={styles.fieldValue} value={antTraco} onChangeText={setAntTraco} placeholder="Nome do traço especial" /></View>
            <Text style={[styles.textAreaLabel, { marginTop: 8 }]}>Vínculo do Antecedente</Text>
            <TextInput style={styles.textArea} value={antVinculo} onChangeText={setAntVinculo} placeholder="Conexões e legados com o mundo mortal..." multiline />
          </View>
        </View>

        {/* 16. APARÊNCIA E HISTÓRIA */}
        <View style={[styles.section, styles.borderForest]}>
          <Text style={styles.sectionTitle}>🪶 Aparência e História</Text>
          <View style={styles.sectionBody}>
            <Text style={styles.textAreaLabel}>Aparência</Text>
            <TextInput style={styles.textArea} value={aparencia} onChangeText={setAparencia} placeholder="Altura, feições, marcas de semideus..." multiline />
            <Text style={[styles.textAreaLabel, { marginTop: 8 }]}>História (Resumo)</Text>
            <TextInput style={[styles.textArea, { minHeight: 100 }]} value={historia} onChangeText={setHistoria} placeholder="Como descobriu sua filiação? Sua jornada até o acampamento..." multiline />
          </View>
        </View>

        {/* 17. NOTAS GERAIS
        <View style={[styles.section, styles.borderGold]}>
          <Text style={styles.sectionTitle}>📝 Notas</Text>
          <View style={styles.sectionBody}>
            <TextInput style={[styles.textArea, { minHeight: 120 }]} value={notes} onChangeText={setNotas} placeholder="Anotações de sessão, ganchos de história, lembretes importantes..." multiline />
          </View>
        </View> */}

        {/* RODAPÉ */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>SEMIDEUSES RPG ✦ BASEADO EM D&D 5E</Text>
          <Text style={styles.footerSubText}>Universo Percy Jackson</Text>
        </View>
      </ScrollView>
    </View>
  );
}

// ═══ ESTILOS COMPLETOS (BASEADOS EM PAPIRO E TEMAS RPG MOBILE) ═══
const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: '#e8dfd0' },
  saveBar: { backgroundColor: '#1a3a5c', padding: 12, borderBottomWidth: 2, borderColor: '#c8952a', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 45 },
  saveBarSystem: { color: 'rgba(255,255,255,0.7)', fontSize: 9, fontWeight: 'bold', letterSpacing: 2 },
  saveBarCharacter: { color: '#e8b84b', fontSize: 12, fontWeight: 'bold', letterSpacing: 1 },
  clearBtn: { borderColor: '#c0392b', borderWidth: 1.5, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 4, backgroundColor: 'rgba(192,57,43,0.1)' },
  clearBtnText: { color: '#ff7864', fontSize: 10, fontWeight: 'bold' },
  container: { flex: 1 },
  contentContainer: { paddingBottom: 40 },
  header: { backgroundColor: '#1a3a5c', paddingVertical: 24, alignItems: 'center', borderBottomWidth: 3, borderColor: '#c8952a' },
  headerTitle: { color: '#fff', fontSize: 28, fontWeight: 'bold', letterSpacing: 5, textShadowColor: 'rgba(200,149,42,0.4)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 10 },
  headerSubtitle: { color: '#e8b84b', fontSize: 10, letterSpacing: 5, marginTop: 4, fontWeight: '600' },
  headerCamp: { color: 'rgba(232,184,75,0.65)', fontSize: 8, letterSpacing: 3, marginTop: 6, textTransform: 'uppercase' },
  section: { backgroundColor: '#fdf8f0', marginHorizontal: 12, marginTop: 15, borderRadius: 6, overflow: 'hidden', elevation: 3, shadowColor: '#2c1f0e', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 4, borderTopWidth: 4 },
  borderSky: { borderTopColor: '#2a6496' },
  borderRed: { borderTopColor: '#c0392b' },
  borderForest: { borderTopColor: '#2e7d4f' },
  borderGold: { borderTopColor: '#c8952a' },
  sectionTitle: { fontSize: 11, fontWeight: 'bold', color: '#5a3e25', letterSpacing: 2.5, textTransform: 'uppercase', paddingHorizontal: 14, paddingVertical: 10, backgroundColor: '#f5ede0', borderBottomWidth: 1, borderColor: '#ddd0bc' },
  sectionBody: { padding: 14 },
  fieldRow: { borderBottomWidth: 1, borderBottomColor: '#c8b89a', borderStyle: 'dashed', paddingVertical: 4, marginBottom: 8 },
  fieldLabel: { fontSize: 8.5, fontWeight: 'bold', color: '#8a6a4a', textTransform: 'uppercase', letterSpacing: 1 },
  fieldValue: { fontSize: 14.5, color: '#2c1f0e', paddingVertical: 2, height: 32 },
  fieldValueBold: { fontSize: 16, fontWeight: 'bold', color: '#1a3a5c', paddingVertical: 2, height: 34 },
  rowLayout: { flexDirection: 'row', alignItems: 'center' },
  resourceLabel: { fontSize: 9, fontWeight: 'bold', letterSpacing: 1, marginBottom: 4 },
  resourceInput: { borderWidth: 1, borderColor: '#c8b89a', borderRadius: 4, textAlign: 'center', fontSize: 18, fontWeight: 'bold', width: 65, height: 36, color: '#2c1f0e' },
  slash: { fontSize: 20, marginHorizontal: 8, color: '#8a6a4a' },
  pvBarTrack: { height: 8, backgroundColor: '#ede0cc', borderRadius: 4, marginTop: 8, borderWidth: 1, borderColor: '#ddd0bc', overflow: 'hidden' },
  pvBarFill: { height: '100%', borderRadius: 4 },
  miniLabel: { fontSize: 8, fontWeight: 'bold', color: '#8a6a4a', letterSpacing: 0.5, marginBottom: 3 },
  combatBoxInput: { borderWidth: 1, borderColor: '#c8b89a', backgroundColor: '#fff', borderRadius: 4, height: 38, fontSize: 16, fontWeight: 'bold', textAlign: 'center', color: '#2c1f0e' },
  favorDot: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: '#d4a843', backgroundColor: '#f5ede0', alignItems: 'center', justifyContent: 'center', marginRight: 5 },
  favorDotFilled: { backgroundColor: '#c8952a' },
  favorMaxLabel: { fontSize: 8.5, color: '#b89a7a', marginLeft: 8, marginRight: 4 },
  favorMaxInput: { backgroundColor: '#f5ede0', borderWidth: 1, borderColor: '#c8b89a', borderRadius: 3, width: 34, height: 24, textAlign: 'center', fontSize: 12, fontWeight: 'bold', color: '#5a3e25' },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', padding: 4 },
  attrBox: { backgroundColor: '#f5ede0', borderWidth: 1, borderColor: '#c8b89a', borderRadius: 8, width: width / 3 - 16, padding: 8, alignItems: 'center', marginBottom: 10 },
  attrBoxName: { fontSize: 7.5, fontWeight: 'bold', color: '#8a6a4a', letterSpacing: 0.5, textAlign: 'center' },
  attrBoxValue: { fontSize: 24, fontWeight: 'bold', color: '#1a3a5c', textAlign: 'center', width: '100%', height: 38 },
  attrModWrap: { backgroundColor: '#2a6496', borderRadius: 4, width: '90%', alignItems: 'center', paddingVertical: 1 },
  attrModText: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
  saveRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#ddd0bc' },
  saveName: { flex: 1, fontSize: 13, color: '#5a3e25', fontWeight: '500', marginLeft: 10 },
  modInput: { backgroundColor: '#f5ede0', borderWidth: 1, borderColor: '#ddd0bc', borderRadius: 3, width: 44, height: 26, textAlign: 'center', fontSize: 13, fontWeight: 'bold', color: '#2c1f0e' },
  checkBox: { width: 16, height: 16,  borderWidth: 1.5, borderColor: '#c8b89a', backgroundColor: '#f5ede0', borderRadius: 3, alignItems: 'center', justifyContent: 'center' },
  checkBoxChecked: { backgroundColor: '#2a6496', borderColor: '#2a6496' },
  checkBoxSpec: { borderColor: '#c8b89a' },
  checkBoxSpecChecked: { backgroundColor: '#2e7d4f', borderColor: '#2e7d4f' },
  checkBoxText: { fontSize: 10, color: '#fff', fontWeight: 'bold', lineHeight: 12 },
  skillRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#ddd0bc' },
  skillName: { flex: 1, fontSize: 13, color: '#2c1f0e', fontWeight: '500', marginLeft: 8 },
  skillAttr: { fontSize: 8.5, fontWeight: 'bold', width: 36, textAlign: 'right', marginRight: 10 },
  skillTotal: { fontSize: 12, fontWeight: 'bold', color: '#2a6496', minWidth: 32, textAlign: 'center', backgroundColor: '#eaf4fb', borderWidth: 1, borderColor: '#d6eaf8', borderRadius: 3, paddingVertical: 1 },
  cardItem: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd0bc', borderRadius: 6, padding: 10, marginBottom: 12 },
  cardInputBold: { fontSize: 14, fontWeight: 'bold', color: '#2c1f0e', borderBottomWidth: 1, borderBottomColor: '#c8b89a', paddingVertical: 2, marginBottom: 6 },
  tableInput: { borderBottomWidth: 1, borderBottomColor: '#ddd0bc', fontSize: 13, color: '#2c1f0e', paddingVertical: 3 },
  textArea: { borderBottomWidth: 1, borderBottomColor: '#c8b89a', fontSize: 13, color: '#2c1f0e', minHeight: 48, textAlignVertical: 'top', paddingVertical: 4 },
  textAreaLabel: { fontSize: 8.5, fontWeight: 'bold', color: '#2e7d4f', textTransform: 'uppercase', letterSpacing: 1, marginTop: 10, marginBottom: 2 },
  btnDeleteRow: { alignSelf: 'flex-end', marginTop: 8, paddingHorizontal: 8, paddingVertical: 2 },
  btnDeleteRowText: { color: '#c0392b', fontSize: 11, fontWeight: '600' },
  btnAddRow: { borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#2a6496', backgroundColor: '#eaf4fb', padding: 10, borderRadius: 4, alignItems: 'center', marginTop: 4 },
  btnAddRowText: { color: '#2a6496', fontSize: 11, fontWeight: 'bold', letterSpacing: 1, textTransform: 'uppercase' },
  relicCard: { backgroundColor: '#fdf3dc', borderWidth: 1, borderColor: '#d4a843', borderRadius: 6, padding: 12, marginBottom: 12, borderTopWidth: 3, borderTopColor: '#c8952a' },
  relicFieldLabel: { fontSize: 8, fontWeight: 'bold', color: '#8a6a4a', textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 8, marginBottom: 2 },
  relicTextArea: { backgroundColor: 'rgba(253,243,220,0.6)', borderBottomWidth: 1, borderBottomColor: '#d4a843', fontSize: 13, color: '#2c1f0e', minHeight: 40, textAlignVertical: 'top', padding: 4, borderRadius: 3 },
  dracmaFooter: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fdf3dc', borderColor: '#ddd0bc', borderWidth: 1, borderRadius: 4, marginTop: 12, padding: 8 },
  dracmaLabel: { flex: 1, fontSize: 9, fontWeight: 'bold', color: '#c8952a', textTransform: 'uppercase' },
  dracmaInput: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#d4a843', borderRadius: 4, width: 80, height: 30, textAlign: 'center', fontSize: 14, fontWeight: 'bold', color: '#5a3e25' },
  dracmaUnit: { fontSize: 10, color: '#c8952a', fontWeight: 'bold', marginLeft: 6 },
  footer: { paddingVertical: 20, alignItems: 'center', backgroundColor: '#1a3a5c', marginTop: 25 },
  footerText: { color: 'rgba(255,255,255,0.4)', fontSize: 8.5, letterSpacing: 2, fontWeight: 'bold' },
  footerSubText: { color: 'rgba(255,255,255,0.3)', fontSize: 8, letterSpacing: 1, marginTop: 2 }
});