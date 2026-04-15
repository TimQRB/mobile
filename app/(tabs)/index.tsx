import { FlatList, Image, Pressable, Text, TouchableOpacity, View } from "react-native";
import { Fragment } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { offers, images } from "../../constants";
import clsx from "clsx";
import CartButton from "../../components/cartButton";

export default function Index() {
  return (
    <SafeAreaView className="bg-white flex-1">
      <View className="flex-between flex-row w-full mb-2 px-5">
        <View className="flex-start">
          <Text className="text-green-600 body-medium">DELIVER TO</Text>
          <TouchableOpacity
            className="flex-center flex-row gap-x-1 mt-0.5"
            android_ripple={{ color: "#e5e7eb" }}
          >
            <Text className="paragraph-bold text-dark-100">
              Petropavlovsk, KZ
            </Text>
            <Image
              source={images.arrowDown}
              className="size-3"
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        <CartButton />
      </View>

      <FlatList
        data={offers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => {
          const isEven: boolean = index % 2 === 0;
          return (
            <View>
              <Pressable
                className={clsx(
                  "offer-card",
                  isEven ? "flex-row-reverse" : "flex-row",
                )}
                style={{ backgroundColor: item.color }}
                android_ripple={{ color: "#ffffff22" }}
              >
                {() => (
                  <Fragment>
                    <View className="h-full w-1/2">
                      <Image
                        source={item.image}
                        className="size-full"
                        resizeMode="contain"
                      />
                    </View>
                    <View
                      className={clsx(
                        "offer-card_info",
                        isEven ? "pl-10" : "pr-10",
                      )}
                    >
                      <Text className="h1-bold text-white leading-tight">
                        {item.title}
                      </Text>
                      <Image
                        source={images.arrowRight}
                        className="size-10"
                        resizeMode="contain"
                        tintColor="#ffffff"
                      />
                    </View>
                  </Fragment>
                )}
              </Pressable>
            </View>
          );
        }}
        contentContainerClassName="pb-28 px-5"
      />
    </SafeAreaView>
  );
}

