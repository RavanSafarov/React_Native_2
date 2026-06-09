import React from 'react';
import { ScrollView } from 'react-native';


import Header from './Header';
import ProfileCard from './ProfileCard';
const TeamScreen = () => {
  return (
    <ScrollView>
      <Header title="Наша команда" />

      <ProfileCard
        name="Аня"
        role="Frontend"
        avatar="https://i.pravatar.cc/150?img=1"
      />

      <ProfileCard
        name="Иван"
        role="Backend"
        avatar="https://i.pravatar.cc/150?img=2"
      />

      <ProfileCard
        name="Мария"
        role="Designer"
        avatar="https://i.pravatar.cc/150?img=3"
      />

      <ProfileCard
        name="Дмитрий"
        role="QA Engineer"
        avatar="https://i.pravatar.cc/150?img=4"
      />
    </ScrollView>
  );
};

export default TeamScreen;