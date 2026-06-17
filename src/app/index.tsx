import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Share
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Shield, Sword, Dices, Scroll, Backpack, Trash2, Share2 } from 'lucide-react-native';

const STORAGE_KEY = '@semideuses_app_ficha';

// --- Interfaces de Tipagem ---
interface Atributos {
  for: string;
  des: string;
  con: string;
  int: string;
  sab: string;
  car: string;
}

type AtributoChave = keyof Atributos;

interface Skill {
  name: string;
  attr: AtributoChave;
}

interface Arma {
  nome: string;
  bonus: string;
  dano: string;
  propriedades: string;
}

interface Equipamento {
  nome: string;
  qtd: string;
  notas: string;
}

interface StorageData {
  nome?: string;
  filiacao?: string;
  antecedente?: string;
  caminho?: string;
  nivel?: string;
  proficiencia?: string;
  pvAtual?: string;
  pvMax?: string;
  mpAtual?: string;
  mpMax?: string;
  ca?: string;
  ini?: string;
  favorCurrent?: number;
  favorMax?: number;
  atributos?: Atributos;
  skillProf?: boolean[];
  skillSpec?: boolean[];
  armas?: Arma[];
  equipamentos?: Equipamento[];
  dracmas?: string;
}

export default function App() {
  // --- Estados da Ficha ---
  const [nome, setNome] = useState<string>('');
  const [filiacao, setFiliacao] = useState<string>('');
  const [antecedente, setAntecedente] = useState<string>('');
  const [caminho, setCaminho] = useState<string>('');
  const [nivel, setNivel] = useState<string>('1');
  const [proficiencia, setProficiencia] = useState<string>('+2');
 
  // Combate e Recursos
  const [pvAtual, setPvAtual] = useState<string>('');
  const [pvMax, setPvMax] = useState<string>('');
  const [mpAtual, setMpAtual] = useState<string>('');
  const [mpMax, setMpMax] = useState<string>('');
  const [ca, setCa] = useState<string>('');
  const [ini, setIni] = useState<string>('');
  const [favorCurrent, setFavorCurrent] = useState<number>(3);
  const [favorMax, setFavorMax] = useState<number>(5);

  // Atributos
  const [atributos, setAtributos] = useState<Atributos>({
    for: '10', des: '10', con: '10', int: '10', sab: '10', car: '10'
  });

  // Perícias Base
  const skillsList: Skill[] = [
    { name: 'Atletismo', attr: 'for' }, { name: 'Acrobacia', attr: 'des' },
    { name: 'Furtividade', attr: 'des' }, { name: 'Prestidigitação', attr: 'des' },
    { name: 'Arcanismo', attr: 'int' }, { name: 'História', attr: 'int' },
    { name: 'Investigação', attr: 'int' }, { name: 'Natureza', attr: 'int' },
    { name: 'Religião', attr: 'int' }, { name: 'Mitologia', attr: 'int' },
    { name: 'Lidar com Animais', attr: 'sab' }, { name: 'Intuição', attr: 'sab' },
    { name: 'Medicina', attr: 'sab' }, { name: 'Percepção', attr: 'sab' },
    { name: 'Sobrevivência', attr: 'sab' }, { name: 'Atuação', attr: 'car' },
    { name: 'Enganação', attr: 'car' }, { name: 'Intimidação', attr: 'car' },
    { name: 'Persuasão', attr: 'car' }
  ];

  const [skillProf, setSkillProf] = useState<boolean[]>(Array(skillsList.length).fill(false));
  const [skillSpec, setSkillSpec] = useState<boolean[]>(Array(skillsList.length).fill(false));

  // Listas Dinâmicas
  const [armas, setArmas] = useState<Arma[]>([{ nome: '', bonus: '', dano: '', propriedades: '' }]);
  const [equipamentos, setEquipamentos] = useState<Equipamento[]>([{ nome: '', qtd: '1', notas: '' }]);
  const [dracmas, setDracmas] = useState<string>('0');

  const [status, setStatus] = useState<string>('✦ Salvo');
  const isInitialMount = useRef<boolean>(true);

  // --- Funções Auxiliares de Cálculo ---
  const getMod = (val: string): string => {
    const num = parseInt(val) || 10;
    const mod = Math.floor((num - 10) / 2);
    return (mod >= 0 ? '+' : '') + mod;
  };

  const calculateSkillTotal = (skillIndex: number, attr: AtributoChave): number => {
    const attrVal = parseInt(atributos[attr]) || 10;
    const attrMod = Math.floor((attrVal - 10) / 2);
    const profBonus = parseInt(proficiencia.replace('+', '')) || 2;

    if (skillSpec[skillIndex]) return attrMod + (profBonus * 2);
    if (skillProf[skillIndex]) return attrMod + profBonus;
    return attrMod;
  };

  // --- Salvamento Automático ---
  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    setStatus('⟳ Alterado...');
    const delayDebounce = setTimeout(() => {
      saveData();
    }, 1500);

    return () => clearTimeout(delayDebounce);
  }, [nome, filiacao, antecedente, caminho, nivel, proficiencia, pvAtual, pvMax, mpAtual, mpMax, ca, ini, favorCurrent, favorMax, atributos, skillProf, skillSpec, armas, equipamentos, dracmas]);

  const saveData = async () => {
    try {
      const dataToSave: StorageData = {
        nome, filiacao, antecedente, caminho, nivel, proficiencia,
        pvAtual, pvMax, mpAtual, mpMax, ca, ini, favorCurrent, favorMax,
        atributos, skillProf, skillSpec, armas, equipamentos, dracmas
      };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
      const now = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      setStatus(`✦ Salvo às ${now}`);
    } catch (e) {
      setStatus('⚠️ Erro ao salvar');
    }
  };

  const loadData = async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const d: StorageData = JSON.parse(raw);
        if (d.nome !== undefined) setNome(d.nome);
        if (d.filiacao !== undefined) setFiliacao(d.filiacao);
        if (d.antecedente !== undefined) setAntecedente(d.antecedente);
        if (d.caminho !== undefined) setCaminho(d.caminho);
        if (d.nivel !== undefined) setNivel(d.nivel);
        if (d.proficiencia !== undefined) setProficiencia(d.proficiencia);
        if (d.pvAtual !== undefined) setPvAtual(d.pvAtual);
        if (d.pvMax !== undefined) setPvMax(d.pvMax);
        if (d.mpAtual !== undefined) setMpAtual(d.mpAtual);
        if (d.mpMax !== undefined) setMpMax(d.mpMax);
        if (d.ca !== undefined) setCa(d.ca);
        if (d.ini !== undefined) setIni(d.ini);
        if (d.favorCurrent !== undefined) setFavorCurrent(d.favorCurrent);
        if (d.favorMax !== undefined) setFavorMax(d.favorMax);
        if (d.atributos !== undefined) setAtributos(d.atributos);
        if (d.skillProf !== undefined) setSkillProf(d.skillProf);
        if (d.skillSpec !== undefined) setSkillSpec(d.skillSpec);
        if (d.armas !== undefined) setArmas(d.armas);
        if (d.equipamentos !== undefined) setEquipamentos(d.equipamentos);
        if (d.dracmas !== undefined) setDracmas(d.dracmas);
      }
    } catch (e) {
      Alert.alert("Erro", "Não foi possível carregar os dados.");
    }
  };

  const exportData = async () => {
    try {
      const currentData = { nome, filiacao, nivel, atributos, armas };
      await Share.share({
        message: JSON.stringify(currentData, null, 2),
        title: `Ficha de ${nome || 'Semideus'}`
      });
    } catch (error) {
      Alert.alert("Erro", "Não foi possível exportar.");
    }
  };

  const clearData = () => {
    Alert.alert("Apagar Ficha", "Tem certeza de que quer limpar os dados?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Apagar", style: "destructive", onPress: () => {
          AsyncStorage.removeItem(STORAGE_KEY);
          setNome(''); setFiliacao(''); setAtributos({for:'10',des:'10',con:'10',int:'10',sab:'10',car:'10'});
          setArmas([]); setEquipamentos([]); setDracmas('0');
          setStatus('🗑 Ficha Limpa');
        }
      }
    ]);
  };

  const renderFavorDots = () => {
    let dots: React.JSX.Element[] = [];
    for (let i = 1; i <= favorMax; i++) {
      dots.push(
        <TouchableOpacity
          key={i}
          onPress={() => setFavorCurrent(favorCurrent === i ? i - 1 : i)}
          style={[styles.favorDot, i <= favorCurrent && styles.favorDotFilled]}
        >
          <Text style={{fontSize: 10, color: i <= favorCurrent ? '#fff' : 'transparent'}}>⚡</Text>
        </TouchableOpacity>
      );
    }
    return dots;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.saveBar}>
        <View>
          <Text style={styles.saveBarTitle}>SEMIDEUSES RPG</Text>
          <Text style={styles.saveBarName} numberOfLines={1}>{nome || 'Ficha de Personagem'}</Text>
        </View>
        <View style={styles.buttonBar}>
          <Text style={styles.statusText}>{status}</Text>
          <TouchableOpacity onPress={exportData} style={styles.actionBtn}><Share2 size={14} color="#7ec8f0" /></TouchableOpacity>
          <TouchableOpacity onPress={clearData} style={styles.actionBtn}><Trash2 size={14} color="#f27c7c" /></TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Shield size={16} color="#2a6496" />
            <Text style={styles.sectionTitle}>🏛️ IDENTIDADE</Text>
          </View>
          <View style={styles.sectionBody}>
            <View style={styles.fieldRow}>
              <Text style={styles.fieldLabel}>NOME</Text>
              <TextInput style={styles.fieldValue} value={nome} onChangeText={setNome} placeholder="Nome do herói" />
            </View>
            <View style={styles.fieldRow}>
              <Text style={styles.fieldLabel}>FILIAÇÃO</Text>
              <TextInput style={styles.fieldValue} value={filiacao} onChangeText={setFiliacao} placeholder="Filho(a) de..." />
            </View>
            <View style={styles.fieldRow}>
              <Text style={styles.fieldLabel}>CAMINHO</Text>
              <TextInput style={styles.fieldValue} value={caminho} onChangeText={setCaminho} placeholder="Caminho Divino" />
            </View>
            <View style={[styles.fieldRow, {borderBottomWidth: 0}]}>
              <Text style={styles.fieldLabel}>NÍVEL</Text>
              <TextInput style={[styles.fieldValue, styles.numericValue]} keyboardType="numeric" value={nivel} onChangeText={setNivel} />
              <Text style={[styles.fieldLabel, {marginLeft: 10}]}>BÔNUS PROF.</Text>
              <TextInput style={[styles.fieldValue, styles.numericValue]} value={proficiencia} onChangeText={setProficiencia} />
            </View>
          </View>
        </View>

        <View style={[styles.section, styles.borderRed]}>
          <View style={styles.sectionHeader}>
            <Sword size={16} color="#c0392b" />
            <Text style={styles.sectionTitle}>⚔️ COMBATE</Text>
          </View>
          <View style={styles.sectionBody}>
            <View style={styles.resourceRow}>
              <Text style={styles.resourceLabel}>PV</Text>
              <TextInput style={styles.resourceInput} placeholder="Atual" keyboardType="numeric" value={pvAtual} onChangeText={setPvAtual} />
              <Text style={styles.resourceSlash}>/</Text>
              <TextInput style={styles.resourceInput} placeholder="Max" keyboardType="numeric" value={pvMax} onChangeText={setPvMax} />
            </View>
           
            <View style={styles.resourceRow}>
              <Text style={styles.resourceLabel}>MP</Text>
              <TextInput style={styles.resourceInput} placeholder="Atual" keyboardType="numeric" value={mpAtual} onChangeText={setMpAtual} />
              <Text style={styles.resourceSlash}>/</Text>
              <TextInput style={styles.resourceInput} placeholder="Max" keyboardType="numeric" value={mpMax} onChangeText={setMpMax} />
            </View>

            <View style={styles.favorContainer}>
              <Text style={styles.favorLabel}>⚡ FAVOR DIVINO</Text>
              <View style={styles.dotsRow}>{renderFavorDots()}</View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Dices size={16} color="#2a6496" />
            <Text style={styles.sectionTitle}>🎲 ATRIBUTOS</Text>
          </View>
          <View style={styles.gridContainer}>
            {(Object.keys(atributos) as AtributoChave[]).map((attr) => (
              <View key={attr} style={styles.attrBox}>
                <Text style={styles.attrName}>{attr.toUpperCase()}</Text>
                <TextInput
                  style={styles.attrValue}
                  keyboardType="numeric"
                  value={atributos[attr]}
                  onChangeText={(text) => setAtributos({...atributos, [attr]: text})}
                />
                <View style={styles.modBadge}>
                  <Text style={styles.modText}>{getMod(atributos[attr])}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.section, styles.borderForest]}>
          <View style={styles.sectionHeader}>
            <Scroll size={16} color="#2e7d4f" />
            <Text style={styles.sectionTitle}>📜 PERÍCIAS</Text>
          </View>
          <View style={styles.sectionBody}>
            {skillsList.map((skill, index) => {
              const total = calculateSkillTotal(index, skill.attr);
              return (
                <View key={index} style={styles.skillRow}>
                  <TouchableOpacity
                    style={[styles.skillCheck, skillProf[index] && styles.skillCheckActive]}
                    onPress={() => {
                      let copy = [...skillProf]; copy[index] = !copy[index]; setSkillProf(copy);
                    }}
                  />
                  <TouchableOpacity
                    style={[styles.skillCheck, styles.skillSpecCheck, skillSpec[index] && styles.skillSpecActive]}
                    onPress={() => {
                      let copy = [...skillSpec]; copy[index] = !copy[index]; setSkillSpec(copy);
                    }}
                  />
                  <Text style={styles.skillTextName}>{skill.name}</Text>
                  <Text style={styles.skillTextAttr}>{skill.attr.toUpperCase()}</Text>
                  <Text style={styles.skillTextTotal}>{total >= 0 ? `+${total}` : total}</Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={[styles.section, styles.borderGold]}>
          <View style={styles.sectionHeader}>
            <Backpack size={16} color="#c8952a" />
            <Text style={styles.sectionTitle}>🎒 EQUIPAMENTO</Text>
          </View>
          <View style={styles.sectionBody}>
            <View style={styles.fieldRow}>
              <Text style={styles.fieldLabel}>DRACMAS</Text>
              <TextInput style={styles.fieldValue} keyboardType="numeric" value={dracmas} onChangeText={setDracmas} />
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e8dfd0' },
  saveBar: { backgroundColor: '#1a3a5c', paddingHorizontal: 16, paddingVertical: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 2, borderBottomColor: '#c8952a' },
  saveBarTitle: { color: 'rgba(255,255,255,0.7)', fontSize: 9, fontWeight: 'bold', letterSpacing: 2 },
  saveBarName: { color: '#e8b84b', fontSize: 12, fontWeight: 'bold', maxWidth: 160 },
  buttonBar: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  statusText: { color: '#6ddb9b', fontSize: 9, marginRight: 4 },
  actionBtn: { padding: 6, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.1)' },
  scrollBody: { padding: 14, gap: 14 },
  section: { backgroundColor: '#fdf8f0', borderRadius: 6, borderWidth: 1, borderColor: '#c8b89a', overflow: 'hidden', elevation: 2 },
  borderRed: { borderTopWidth: 3, borderTopColor: '#c0392b' },
  borderForest: { borderTopWidth: 3, borderTopColor: '#2e7d4f' },
  borderGold: { borderTopWidth: 3, borderTopColor: '#c8952a' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8, backgroundColor: '#f5ede0', gap: 8 },
  sectionTitle: { fontFamily: 'sans-serif-condensed', fontSize: 11, fontWeight: 'bold', color: '#5a3e25', letterSpacing: 1 },
  sectionBody: { padding: 12 },
  fieldRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#ddd0bc' },
  fieldLabel: { fontSize: 10, fontWeight: 'bold', color: '#8a6a4a', width: 75 },
  fieldValue: { flex: 1, fontSize: 14, color: '#2c1f0e', paddingVertical: 2, borderBottomWidth: 1, borderBottomColor: '#c8b89a', borderStyle: 'dashed' },
  numericValue: { maxWidth: 50, textAlign: 'center' },
  resourceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, backgroundColor: '#ede0cc', padding: 6, borderRadius: 4 },
  resourceLabel: { fontSize: 14, fontWeight: 'bold', width: 30, textAlign: 'center' },
  resourceInput: { flex: 1, textAlign: 'center', backgroundColor: '#fff', borderRadius: 3, paddingVertical: 2, fontSize: 14, fontWeight: 'bold' },
  resourceSlash: { paddingHorizontal: 8, fontSize: 16, color: '#8a6a4a' },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', padding: 8, gap: 8, justifyContent: 'space-between' },
  attrBox: { width: '31%', backgroundColor: '#f5ede0', borderWidth: 1, borderColor: '#c8b89a', borderRadius: 6, padding: 6, alignItems: 'center' },
  attrName: { fontSize: 9, color: '#8a6a4a', fontWeight: 'bold' },
  attrValue: { fontSize: 22, fontWeight: 'bold', color: '#1a3a5c', textAlign: 'center', paddingVertical: 0 },
  modBadge: { backgroundColor: '#2a6496', borderRadius: 4, paddingHorizontal: 8, paddingVertical: 2, marginTop: 4 },
  modText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
  favorContainer: { marginTop: 6, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#ddd0bc' },
  favorLabel: { fontSize: 10, fontWeight: 'bold', color: '#c8952a', marginBottom: 6 },
  dotsRow: { flexDirection: 'row', gap: 6 },
  favorDot: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: '#d4a843', backgroundColor: '#f5ede0', alignItems: 'center', justifyContent: 'center' },
  favorDotFilled: { backgroundColor: '#c8952a', borderColor: '#c8952a' },
  skillRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 5, borderBottomWidth: 1, borderBottomColor: '#ddd0bc' },
  skillCheck: { width: 14, height: 14, borderWidth: 1.5, borderColor: '#8a6a4a', borderRadius: 3, marginRight: 6 },
  skillCheckActive: { backgroundColor: '#2a6496', borderColor: '#2a6496' },
  skillSpecCheck: { borderColor: '#2e7d4f', marginRight: 10 },
  skillSpecActive: { backgroundColor: '#2e7d4f' },
  skillTextName: { flex: 1, fontSize: 13, color: '#2c1f0e' },
  skillTextAttr: { fontSize: 9, fontWeight: 'bold', color: '#8a6a4a', width: 35, textAlign: 'center' },
  skillTextTotal: { fontSize: 13, fontWeight: 'bold', color: '#2a6496', width: 30, textAlign: 'right' }
});