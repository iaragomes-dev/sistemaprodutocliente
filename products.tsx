import { useEffect, useState } from "react";
import { View, Text, Pressable, FlatList, Alert } from "react-native";
import { initDb } from "../../src/db/database";
import {
  createProduct,
  deleteProduct,
  listProducts,
  Product,
} from "../../src/repositories/products.repo";
import { FormInput } from "../../src/components/FormInput";

function formatMoneyBRL(cents: number) {
  return (cents / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export default function Products() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState(""); // valor digitado em reais
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  async function refresh() {
    const data = await listProducts();
    setItems(data);
  }

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        await initDb();
        await refresh();
      } catch (e: any) {
        Alert.alert("Erro", e?.message ?? "Erro ao inicializar o banco.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function onAdd() {
    if (!name.trim()) {
      Alert.alert("Atenção", "Nome é obrigatório.");
      return;
    }

    const normalized = price.replace(",", ".").trim();
    const value = Number(normalized);

    if (!Number.isFinite(value) || value <= 0) {
      Alert.alert("Atenção", "Preço inválido. Ex: 19.90");
      return;
    }

    const cents = Math.round(value * 100);

    try {
      setLoading(true);
      await createProduct(name, cents);
      setName("");
      setPrice("");
      await refresh();
    } catch (e: any) {
      Alert.alert("Erro", e?.message ?? "Erro ao salvar produto.");
    } finally {
      setLoading(false);
    }
  }

  function onDelete(id: number) {
    Alert.alert("Remover", "Deseja excluir este produto?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          try {
            setLoading(true);
            await deleteProduct(id);
            await refresh();
          } catch (e: any) {
            Alert.alert("Erro", e?.message ?? "Erro ao excluir produto.");
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  }

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: "700" }}>
        Cadastro de Produtos
      </Text>

      <FormInput
        label="Nome*"
        value={name}
        onChangeText={setName}
        placeholder="Ex: Camisa"
      />
      <FormInput
        label="Preço (R$)*"
        value={price}
        onChangeText={setPrice}
        placeholder="Ex: 19.90"
        keyboardType="numeric"
      />

      <Pressable
        onPress={onAdd}
        disabled={loading}
        style={{
          backgroundColor: "#111",
          padding: 12,
          borderRadius: 12,
          alignItems: "center",
          opacity: loading ? 0.6 : 1,
        }}
      >
        <Text style={{ color: "white", fontWeight: "700" }}>
          {loading ? "Salvando..." : "Adicionar Produto"}
        </Text>
      </Pressable>

      <Text style={{ marginTop: 10, fontWeight: "700" }}>
        Lista {items.length ? `(${items.length})` : ""}
      </Text>

      <FlatList
        data={items}
        keyExtractor={(it) => String(it.id)}
        contentContainerStyle={{ gap: 10, paddingBottom: 40 }}
        renderItem={({ item }) => (
          <View
            style={{
              borderWidth: 1,
              borderColor: "#ddd",
              borderRadius: 12,
              padding: 12,
            }}
          >
            <Text style={{ fontWeight: "700" }}>{item.name}</Text>
            <Text>Preço: {formatMoneyBRL(item.price_cents)}</Text>

            <Pressable
              onPress={() => onDelete(item.id)}
              disabled={loading}
              style={{
                marginTop: 10,
                padding: 10,
                borderRadius: 10,
                backgroundColor: "#ffeded",
                opacity: loading ? 0.6 : 1,
              }}
            >
              <Text style={{ color: "#b00020", fontWeight: "700" }}>
                Excluir
              </Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}
