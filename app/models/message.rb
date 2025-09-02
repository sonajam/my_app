class Message < ApplicationRecord
  belongs_to :user

  before_create :generate_slug
  before_create :set_expiration

  validates :encrypted_content, presence: true

  scope :active, -> { where("expires_at > ? AND viewed_at IS NULL", Time.current) }
  scope :expired, -> { where("expires_at <= ? OR viewed_at IS NOT NULL", Time.current) }

  def viewed?
    viewed_at.present?
  end

  def expired?
    expires_at <= Time.current
  end

  def active?
    !viewed? && !expired?
  end

  def status
    return "viewed"  if viewed?
    return "expired" if expired?
    "active"
  end

  private

  def generate_slug
    loop do
      self.slug = SecureRandom.alphanumeric(8)
      break unless Message.exists?(slug: slug)
    end
  end

  def set_expiration
    self.expires_at = 24.hours.from_now
  end
end
