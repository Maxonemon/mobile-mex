import { ScrollView, Text, View } from "react-native";

export default function Index() {
  const posts=[
    {info:{
      avatar:"https://randomuser.me/api/portraits/men/1.jpg",
      name:"John Doe",
      timestamps:"2 hrs ago"
    }, text:"Hello World! This is my first post.",
    image:"https://picsum.photos/200/300"},
    {info:{
      avatar:"https://randomuser.me/api/portraits/women/2.jpg",
      name:"Jane Smith",
      timestamps:"1 hr ago"
    }, text:"Enjoying the sunny weather!",
    image:"https://picsum.photos/200/301"},
    {info:{
      avatar:"https://randomuser.me/api/portraits/men/3.jpg",
      name:"Mike Johnson",
      timestamps:"30 mins ago"
    }, text:"Just had a great workout session.",
    image:"https://picsum.photos/200/302"}, 
    {info:{
      avatar:"https://randomuser.me/api/portraits/women/4.jpg",
      name:"Emily Davis",
      timestamps:"15 mins ago"
    }, text:"Cooking up a storm in the kitchen!",
    image:"https://picsum.photos/200/303"},
    {info:{
      avatar:"https://randomuser.me/api/por traits/men/5.jpg",
      name:"David Wilson",
      timestamps:"5 mins ago"
    }, text:"Reading a fascinating book on history.",
    image:"https://picsum.photos/200/304"}, 
  ]
  return (
   <>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          
          marginBottom: 20,
          backgroundColor:"blue",
          padding:10,

        }}
      >
        
         
          <Text
            style={{ color: "white" , fontWeight: "bold", fontSize:16}}
          >Facebook</Text>
      </View>
      <ScrollView>
        {posts.map((post,index)=>(
          <View key={index}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              padding: 10,
              borderBottomWidth: 1,
              borderBottomColor: "#ccc",
            }}
          >
            <View
              style={{
                width: 50,
                height: 50,
                borderRadius: 25,
                overflow: "hidden",
                marginRight: 10,
              }}
            >
              <img
                src={post.info.avatar}
                alt="avatar"
                style={{ width: "100%", height: "100%" }}
              />
            </View>
            <View>
              <Text style={{ fontWeight: "bold" }}>{post.info.name}</Text>
              <Text style={{ color: "#666" }}>{post.info.timestamps}</Text>
            </View>
          </View>
          <View style={{ padding: 10 }}>
            <Text>{post.text}</Text>
            <img
              src={post.image}
              alt="post"
              style={{ width: "100%", height: 200, marginTop: 10 }}
            />
          </View>
          {/*  like / comment / share icons or text. */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-around",
              padding: 10,
              borderTopWidth: 1,
              borderTopColor: "#ccc",
            }}
          >
            <Text>Like</Text>
            <Text>Comment</Text>
            <Text>Share</Text>  
          </View>
      


            
          </View>
        ))}
      </ScrollView>
      </>
      
    
  );
}
