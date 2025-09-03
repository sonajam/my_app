class PagesController < ApplicationController
  def home
    render inertia: "Home", props: {
      message: "Welcome to your Inertia.js + React app!"
    }
  end
end
