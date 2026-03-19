import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, Text, View } from "react-native";

type Pokemon = {
	name: string;
	url: string;
	imageURL?: string;
};

type Response = {
	count: string;
	next: string;
	previous: string;
	results: Pokemon[];
};

export default function Index() {
	const [pokemons, setPokemons] = useState<Pokemon[]>([]);

	useEffect(() => {
		fetch("https://pokeapi.co/api/v2/pokemon/?limit=20")
			.then((res) => res.json())
			.then((data) => {
				return Promise.all(
					data.results.map((pokemon: any) =>
						fetch(pokemon.url)
							.then((res) => res.json())
							.then((pokeData) => ({
								name: pokemon.name,
								imageURL: pokeData.sprites.front_default,
							})),
					),
				);
			})
			.then((detailedPokemons) => {
				setPokemons(detailedPokemons);
			})
			.catch((err) => {
				console.error(err);
			});
	}, []);
	return (
		<View
			style={{
				flex: 1,
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			<Link href="/details">Details</Link>
			<ScrollView>
				{pokemons.map((pokemon) => (
					<View key={pokemon.name}>
						<Image source={{ uri: pokemon.imageURL }} style={{ width: 100, height: 100 }} />
						<Text>{pokemon.name}</Text>
						{/* <Text>{pokemon.url}</Text> */}
					</View>
				))}
			</ScrollView>
		</View>
	);
}
