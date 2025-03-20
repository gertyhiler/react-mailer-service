class StyleConfig {
  colors = {
    black: "#141313", // #141313
    white: "#ffffff", // #ffffff
    gold: "#BE9841", // #BE9841
    gray: "#F8F8F8", // #F8F8F8
    lightGray: "#E5E9ED", // #E5E9ED
    red: "#CA504A", // #CA504A
    green: "#3EA278", // #3EA278
    blue: "#5E7BB5", // #5E7BB5
    yellow: "#E9931A", // #E9931A
  };

  stroke = {
    lightGray: this.colors.lightGray,
  };
}

const styleConfig = new StyleConfig();

export default styleConfig;
