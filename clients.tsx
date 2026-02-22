import { useEffect, useState } from "react";
import { View, Text, Pressable, FlatList, Alert } from "react-native";
import { initDb } from "../../src/db/database";
import { FormInput } from "../../src/components/FormInput";
import { createClient, deleteClient, listClients, Client } from "../../src/repositories/clients.repo";

export default function Clients() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [items, setItems] = useState<Client[]>([]);

  async function refresh() {
  setItems(await listClients());
}


useEffect(() => {
  (async () => {
    await initDb();
    await refresh();
  })();
}, []);


async function onAdd() {
  if (!name.trim()) {
    Alert.alert("Atenção", "Nome é obrigatório.");
    return;
  }
  await createClient(name, email, phone);
  setName(""); setEmail(""); setPhone("");
  await refresh();
}

  function onDelete(id: number) {
  Alert.alert("Remover", "Deseja excluir este cliente?", [
    { text: "Cancelar", style: "cancel" },
    {
      text: "Excluir",
      style: "destructive",
      onPress: async () => {
        await deleteClient(id);
        await refresh();
      },
    },
  ]);
}

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: "700" }}>Cadastro de Clientes</Text>

      <FormInput label="Nome*" value={name} onChangeText={setName} placeholder="Ex: Iara Gomes" />
      <FormInput label="Email" value={email} onChangeText={setEmail} placeholder="Ex: iara@email.com" keyboardType="email-address" />
      <FormInput label="Telefone" value={phone} onChangeText={setPhone} placeholder="Ex: (21) 99999-9999" keyboardType="phone-pad" />

      <Pressable onPress={onAdd} style={{ backgroundColor: "#111", padding: 12, borderRadius: 12, alignItems: "center" }}>
        <Text style={{ color: "white", fontWeight: "700" }}>Adicionar Cliente</Text>
      </Pressable>

      <Text style={{ marginTop: 10, fontWeight: "700" }}>Lista</Text>

      <FlatList
        data={items}
        keyExtractor={(it) => String(it.id)}
        contentContainerStyle={{ gap: 10, paddingBottom: 40 }}
        renderItem={({ item }) => (
          <View style={{ borderWidth: 1, borderColor: "#ddd", borderRadius: 12, padding: 12 }}>
            <Text style={{ fontWeight: "700" }}>{item.name}</Text>
            {!!item.email && <Text>Email: {item.email}</Text>}
            {!!item.phone && <Text>Telefone: {item.phone}</Text>}

            <Pressable onPress={() => onDelete(item.id)} style={{ marginTop: 10, padding: 10, borderRadius: 10, backgroundColor: "#ffeded" }}>
              <Text style={{ color: "#b00020", fontWeight: "700" }}>Excluir</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}
