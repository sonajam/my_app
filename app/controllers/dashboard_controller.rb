# Protected dashboard showing the current user's sent messages
class DashboardController < ApplicationController
  before_action :require_login

  # Fetches the current user's messages, most recent first, and serializes them into props
  # to be passed to the React Dashboard component
  def index
    messages = current_user.messages.order(created_at: :desc).map do |msg|
      {
        id: msg.id,
        slug: msg.slug,
        url: view_message_url(msg.slug),
        created_at: msg.created_at,
        expires_at: msg.expires_at,
        viewed_at: msg.viewed_at,
        status: msg.status
      }
    end

    render inertia: "Dashboard", props: {
      user: { email: current_user.email },
      messages: messages
    }
  end
end
